// A small, deterministic, read-only query demo. It is not an SQL engine.
export const tables = {
  profile: [
    { name: 'Tinashe Crispen Garidzira', field: 'AI research & full-stack development' }
  ],
  packages: [
    { name: 'axonella', field: 'Computer vision & transfer learning', language: 'Python' },
    { name: 'dataloom', field: 'Object-relational mapping', language: 'Python' },
    { name: 'helperfns', field: 'Machine learning utilities', language: 'Python' },
    { name: 'pigmenta', field: 'Colour palettes', language: 'Python' }
  ],
  projects: [
    { name: 'PairScaleNet', category: 'Medical AI' },
    { name: 'PairScaleNet Medical Atlas', category: 'Medical AI' },
    { name: 'NephroScan', category: 'Medical AI' },
    { name: 'MangoWatch', category: 'Agriculture' },
    { name: 'Eggonomics', category: 'Agriculture' },
    { name: 'AskMe', category: 'Software' },
    { name: 'Blackjack', category: 'Software' }
  ]
};

export const examples = ['SELECT * FROM profile;', 'SELECT * FROM packages;', 'SELECT name, category FROM projects;', 'HELP;'];

export function executeQuery(source) {
  const query = source.trim().replace(/;\s*$/, '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (!query) return { kind: 'message', text: 'Enter a query, or select HELP.' };
  if (query === 'help') return { kind: 'message', text: 'Supported commands: SELECT column [, column] FROM profile | packages | projects, SELECT * FROM a table, HELP and CLEAR. This demo uses local data and cannot alter tables.' };
  if (query === 'clear') return { kind: 'clear' };
  const match = /^select (\*|[a-z_]+(?:\s*,\s*[a-z_]+)*) from ([a-z_]+)$/.exec(query);
  if (!match || !Object.hasOwn(tables, match[2])) {
    return { kind: 'error', text: 'Unsupported query. Try SELECT * FROM packages; or HELP;' };
  }
  const rows = tables[match[2]];
  const available = Object.keys(rows[0]);
  const columns = match[1] === '*' ? available : match[1].split(',').map(c => c.trim());
  if (!columns.every(c => available.includes(c))) return { kind: 'error', text: 'Unknown column. Available columns: ' + available.join(', ') };
  return { kind: 'table', columns, rows: rows.map(row => columns.map(c => row[c])) };
}
