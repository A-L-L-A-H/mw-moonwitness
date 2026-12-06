package cloudagent

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"
)

// ValidateFixture reads a fixture and its local JSON Schema, then validates the
// fixture using the schema keywords used by the checked-in conformance schemas.
// It is intentionally offline and uses only the Go standard library.
func ValidateFixture(fixturePath, schemaPath string) error {
	fixtureBytes, err := readJSON(fixturePath)
	if err != nil {
		return fmt.Errorf("read fixture: %w", err)
	}
	schemaBytes, err := readJSON(schemaPath)
	if err != nil {
		return fmt.Errorf("read schema: %w", err)
	}
	var fixture, schema any
	if err := decodeJSON(fixtureBytes, &fixture); err != nil {
		return fmt.Errorf("decode fixture: %w", err)
	}
	if err := decodeJSON(schemaBytes, &schema); err != nil {
		return fmt.Errorf("decode schema: %w", err)
	}
	root, ok := schema.(map[string]any)
	if !ok {
		return fmt.Errorf("schema root must be an object")
	}
	return validate(fixture, root, root, "$", schemaPath)
}

func decodeJSON(data []byte, dst any) error {
	decoder := json.NewDecoder(bytes.NewReader(data))
	decoder.UseNumber()
	if err := decoder.Decode(dst); err != nil {
		return err
	}
	var trailing any
	if err := decoder.Decode(&trailing); err != io.EOF {
		if err == nil {
			return fmt.Errorf("unexpected trailing JSON value")
		}
		return err
	}
	return nil
}

func readJSON(path string) ([]byte, error) {
	return os.ReadFile(path)
}

func validate(value any, rule, root map[string]any, path, schemaPath string) error {
	if ref, ok := rule["$ref"].(string); ok {
		resolved, err := resolveRef(root, ref)
		if err != nil {
			return fmt.Errorf("%s: %w", path, err)
		}
		if err := validate(value, resolved, root, path, schemaPath); err != nil {
			return err
		}
	}
	if oneOf, ok := rule["oneOf"].([]any); ok {
		matches := 0
		for _, candidate := range oneOf {
			if candidateRule, ok := candidate.(map[string]any); ok && validate(value, candidateRule, root, path, schemaPath) == nil {
				matches++
			}
		}
		if matches != 1 {
			return fmt.Errorf("%s: expected exactly one matching oneOf schema, got %d", path, matches)
		}
	}
	if expected, ok := rule["const"]; ok && !equalJSON(value, expected) {
		return fmt.Errorf("%s: value does not match const", path)
	}
	if values, ok := rule["enum"].([]any); ok {
		found := false
		for _, candidate := range values {
			if equalJSON(value, candidate) {
				found = true
				break
			}
		}
		if !found {
			return fmt.Errorf("%s: value is not in enum", path)
		}
	}
	if typ, ok := rule["type"].(string); ok && !matchesType(value, typ) {
		return fmt.Errorf("%s: expected %s, got %s", path, typ, jsonType(value))
	}
	if object, ok := value.(map[string]any); ok {
		if required, ok := rule["required"].([]any); ok {
			for _, item := range required {
				key, _ := item.(string)
				if _, exists := object[key]; !exists {
					return fmt.Errorf("%s: missing required property %q", path, key)
				}
			}
		}
		properties, _ := rule["properties"].(map[string]any)
		for key, child := range object {
			if childSchema, exists := properties[key]; exists {
				if m, ok := childSchema.(map[string]any); ok {
					if err := validate(child, m, root, path+"."+key, schemaPath); err != nil {
						return err
					}
				}
				continue
			}
			if additional, exists := rule["additionalProperties"]; exists {
				switch spec := additional.(type) {
				case bool:
					if !spec {
						return fmt.Errorf("%s: unexpected property %q", path, key)
					}
				case map[string]any:
					if err := validate(child, spec, root, path+"."+key, schemaPath); err != nil {
						return err
					}
				}
			}
		}
	}
	if array, ok := value.([]any); ok {
		if minimum, ok := number(rule["minItems"]); ok && float64(len(array)) < minimum {
			return fmt.Errorf("%s: array has fewer than %v items", path, minimum)
		}
		if itemRule, ok := rule["items"].(map[string]any); ok {
			for i, item := range array {
				if err := validate(item, itemRule, root, fmt.Sprintf("%s[%d]", path, i), schemaPath); err != nil {
					return err
				}
			}
		}
	}
	if numberValue, ok := number(value); ok {
		if min, ok := number(rule["minimum"]); ok && numberValue < min {
			return fmt.Errorf("%s: number is below minimum %v", path, min)
		}
		if max, ok := number(rule["maximum"]); ok && numberValue > max {
			return fmt.Errorf("%s: number exceeds maximum %v", path, max)
		}
	}
	if text, ok := value.(string); ok {
		if minimum, ok := number(rule["minLength"]); ok && float64(len([]rune(text))) < minimum {
			return fmt.Errorf("%s: string is shorter than %v characters", path, minimum)
		}
		if pattern, ok := rule["pattern"].(string); ok {
			re, err := regexp.Compile(pattern)
			if err != nil {
				return fmt.Errorf("%s: invalid schema pattern: %w", path, err)
			}
			if !re.MatchString(text) {
				return fmt.Errorf("%s: string does not match pattern %q", path, pattern)
			}
		}
		if format, ok := rule["format"].(string); ok {
			if err := validateFormat(text, format); err != nil {
				return fmt.Errorf("%s: %w", path, err)
			}
		}
	}
	return nil
}

func resolveRef(root map[string]any, ref string) (map[string]any, error) {
	if !strings.HasPrefix(ref, "#/") {
		return nil, fmt.Errorf("external schema reference %q is not supported", ref)
	}
	var current any = root
	for _, part := range strings.Split(strings.TrimPrefix(ref, "#/"), "/") {
		part = strings.ReplaceAll(strings.ReplaceAll(part, "~1", "/"), "~0", "~")
		object, ok := current.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("unresolved schema reference %q", ref)
		}
		current, ok = object[part]
		if !ok {
			return nil, fmt.Errorf("unresolved schema reference %q", ref)
		}
	}
	result, ok := current.(map[string]any)
	if !ok {
		return nil, fmt.Errorf("schema reference %q is not an object", ref)
	}
	return result, nil
}

func validateFormat(value, format string) error {
	switch format {
	case "date-time":
		if _, err := time.Parse(time.RFC3339, value); err != nil {
			return fmt.Errorf("invalid date-time %q", value)
		}
	case "ipv4":
		ip := net.ParseIP(value)
		if ip == nil || ip.To4() == nil {
			return fmt.Errorf("invalid IPv4 address %q", value)
		}
	case "uri-reference":
		if _, err := url.Parse(value); err != nil {
			return fmt.Errorf("invalid URI reference %q", value)
		}
	case "uri":
		parsed, err := url.Parse(value)
		if err != nil || parsed.Scheme == "" || parsed.Host == "" {
			return fmt.Errorf("invalid absolute URI %q", value)
		}
	case "uri-template":
		// Validate the literal URI template syntax locally; substitute template
		// expressions before parsing the resulting URI reference.
		if strings.Count(value, "{") != strings.Count(value, "}") || strings.Contains(value, "{}") {
			return fmt.Errorf("invalid URI template %q", value)
		}
		candidate := regexp.MustCompile(`\{[^{}]+\}`).ReplaceAllString(value, "template")
		if _, err := url.Parse(candidate); err != nil {
			return fmt.Errorf("invalid URI template %q", value)
		}
	default:
		return fmt.Errorf("unsupported format assertion %q", format)
	}
	return nil
}

func matchesType(value any, typ string) bool {
	switch typ {
	case "object":
		_, ok := value.(map[string]any)
		return ok
	case "array":
		_, ok := value.([]any)
		return ok
	case "string":
		_, ok := value.(string)
		return ok
	case "integer":
		n, ok := value.(json.Number)
		if !ok {
			return false
		}
		_, err := strconv.ParseInt(string(n), 10, 64)
		return err == nil
	case "number":
		_, ok := number(value)
		return ok
	case "boolean":
		_, ok := value.(bool)
		return ok
	case "null":
		return value == nil
	default:
		return false
	}
}
func jsonType(value any) string {
	switch value.(type) {
	case map[string]any:
		return "object"
	case []any:
		return "array"
	case string:
		return "string"
	case json.Number:
		return "number"
	case bool:
		return "boolean"
	case nil:
		return "null"
	}
	return "unknown"
}
func number(value any) (float64, bool) {
	n, ok := value.(json.Number)
	if !ok {
		return 0, false
	}
	f, err := n.Float64()
	return f, err == nil
}
func equalJSON(a, b any) bool {
	aa, _ := json.Marshal(a)
	bb, _ := json.Marshal(b)
	return bytes.Equal(aa, bb)
}
