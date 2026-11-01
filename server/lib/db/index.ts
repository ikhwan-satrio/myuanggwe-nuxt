import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as DBschema from './schemas';

let url: string;
let authToken: string | undefined;

try {
  const runtime = useRuntimeConfig();
  url = runtime.databaseUrl || process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL!;
  authToken = runtime.databaseAuthToken || process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN;
} catch {
  url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL!;
  authToken = process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN;
}

const client = createClient({
  url,
  authToken,
});

export const db = drizzle(client, { schema: DBschema });
