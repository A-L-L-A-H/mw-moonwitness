const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const p = path.join(os.homedir(), '.claude', 'settings.json');
const raw = fs.readFileSync(p, 'utf8');
const j = JSON.parse(raw);

const ORCA_MARK = 'orca-agent-hook.exe';
let removedGroups = 0;
let removedHooks = 0;

for (const [event, groups] of Object.entries(j.hooks || {})) {
  const kept = [];
  for (const group of groups || []) {
    const hooks = group.hooks || [];
    const survivors = hooks.filter((h) => {
      const blob = [h.command, ...(h.args || [])].join(' ');
      return !blob.includes(ORCA_MARK);
    });
    if (survivors.length !== hooks.length) {
      removedHooks += hooks.length - survivors.length;
      removedGroups += 1;
    }
    if (survivors.length > 0) {
      kept.push({ ...group, hooks: survivors });
    }
  }
  j.hooks[event] = kept;
}

// Preserve original formatting style: 2-space indent + trailing newline.
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');

// Re-read from disk and verify.
const v = JSON.parse(fs.readFileSync(p, 'utf8'));
let remaining = 0;
let keptList = [];
for (const [event, groups] of Object.entries(v.hooks || {})) {
  for (const g of groups || []) {
    for (const h of g.hooks || []) {
      const blob = [h.command, ...(h.args || [])].join(' ');
      if (blob.includes(ORCA_MARK)) remaining++;
      else keptList.push(event + ' :: ' + (h.command || '').slice(0, 80));
    }
  }
}
console.log('removed groups:', removedGroups, 'removed hooks:', removedHooks);
console.log('orca hooks remaining:', remaining);
console.log('surviving hooks:');
keptList.forEach((k) => console.log('  ' + k));
console.log('json valid: true');
