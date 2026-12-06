package cloudagent

import (
	"bytes"
	"os"
	"path/filepath"
	"testing"
)

func TestM12ConformanceFixturesValidateOffline(t *testing.T) {
	root := filepath.Join("..", "..", "contracts", "conformance")
	fixtures := []struct{ name, fixture, schema string }{
		{"RADIUS", filepath.Join(root, "radius", "access_accept.json"), filepath.Join(root, "schemas", "radius-fixture.schema.json")},
		{"ACS", filepath.Join(root, "acs", "bootstrap_inform.json"), filepath.Join(root, "schemas", "acs-fixture.schema.json")},
		{"Telemetry", filepath.Join(root, "telemetry", "flow_enrichment.json"), filepath.Join(root, "schemas", "telemetry-fixture.schema.json")},
	}
	for _, fixture := range fixtures {
		t.Run(fixture.name, func(t *testing.T) {
			if err := ValidateFixture(fixture.fixture, fixture.schema); err != nil {
				t.Fatalf("ValidateFixture() error = %v", err)
			}
		})
	}
}

func TestRejectsInvalidFixture(t *testing.T) {
	root := filepath.Join("..", "..", "contracts", "conformance")
	fixture := filepath.Join(root, "radius", "access_accept.json")
	schema := filepath.Join(root, "schemas", "radius-fixture.schema.json")
	data, err := os.ReadFile(fixture)
	if err != nil {
		t.Fatal(err)
	}
	bad := bytes.Replace(data, []byte(`"version": "1.0.0"`), []byte(`"version": "invalid"`), 1)
	if bytes.Equal(data, bad) {
		t.Fatal("test mutation did not match fixture")
	}
	badPath := filepath.Join(t.TempDir(), "invalid.json")
	if err := os.WriteFile(badPath, bad, 0600); err != nil {
		t.Fatal(err)
	}
	if err := ValidateFixture(badPath, schema); err == nil {
		t.Fatal("ValidateFixture() accepted a schema-invalid fixture")
	}
}
