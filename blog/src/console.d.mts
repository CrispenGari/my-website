export type QueryResult = { kind: 'table'; columns: string[]; rows: string[][] } | { kind: 'message' | 'error'; text: string } | { kind: 'clear' };
export const tables: Record<string, Record<string, string>[]>;
export const examples: string[];
export function executeQuery(query: string): QueryResult;
