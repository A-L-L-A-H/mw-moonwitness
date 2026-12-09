// Minimal front matter reader shared by the docs scripts. The repository has no
// YAML dependency, so this supports exactly the subset the contract allows:
// scalar strings, booleans, and inline or block sequences of plain strings.

function unquote(value) {
  const trimmed = value.trim();
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replaceAll("''", "'");
  }
  return trimmed;
}

function splitInlineSequence(value) {
  const inner = value.slice(1, -1);
  const parts = [];
  let current = '';
  let quote;
  for (const character of inner) {
    if (quote) {
      current += character;
      if (character === quote) quote = undefined;
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      current += character;
      continue;
    }
    if (character === ',') {
      parts.push(current);
      current = '';
      continue;
    }
    current += character;
  }
  if (current.trim()) parts.push(current);
  return parts.map(unquote);
}

export function parseFrontMatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;

  const fields = {};
  const lines = match[1].split(/\r?\n/);
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    index += 1;
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const rawValue = line.slice(colon + 1).trim();

    if (rawValue.startsWith('[')) {
      // An inline sequence may still wrap over several lines.
      let collected = rawValue;
      while (!collected.includes(']') && index < lines.length) {
        collected += ` ${lines[index].trim()}`;
        index += 1;
      }
      fields[key] = splitInlineSequence(collected.slice(0, collected.indexOf(']') + 1));
      continue;
    }

    if (rawValue) {
      if (rawValue === 'true' || rawValue === 'false') fields[key] = rawValue === 'true';
      else fields[key] = unquote(rawValue);
      continue;
    }

    // A key with no inline value owns the indented block that follows it.
    const block = [];
    while (index < lines.length && /^\s+\S/u.test(lines[index])) {
      block.push(lines[index].trim());
      index += 1;
    }
    const joined = block.join(' ');
    fields[key] = joined.startsWith('[')
      ? splitInlineSequence(joined.slice(0, joined.indexOf(']') + 1))
      : block.map((entry) => unquote(entry.replace(/^-\s*/u, '')));
  }

  return fields;
}
