import { Pool, PoolClient, QueryResult, QueryResultRow } from 'pg';
import { config } from './env.js';

class DatabaseInfrastructure {
  private static instance: DatabaseInfrastructure;
  private pool: Pool;

  private constructor() {
    this.pool = new Pool({
      host: config.db.host,
      port: config.db.port,
      database: config.db.name,
      user: config.db.user,
      password: config.db.password,
      max: config.db.max,
      idleTimeoutMillis: config.db.idleTimeoutMillis,
      connectionTimeoutMillis: config.db.connectionTimeoutMillis,
    });

    this.pool.on('connect', () => {
      // Connection successfully checked out from pool
    });

    this.pool.on('error', (err: Error) => {
      console.error('Unexpected error on idle PostgreSQL client', err);
    });
  }

  public static getInstance(): DatabaseInfrastructure {
    if (!DatabaseInfrastructure.instance) {
      DatabaseInfrastructure.instance = new DatabaseInfrastructure();
    }
    return DatabaseInfrastructure.instance;
  }

  public getPool(): Pool {
    return this.pool;
  }

  public async query<T extends QueryResultRow = any>(text: string, params?: any[]): Promise<QueryResult<T>> {
    const start = Date.now();
    const result = await this.pool.query<T>(text, params);
    const duration = Date.now() - start;
    if (config.env === 'development' && duration > 100) {
      console.log(`[DB Slow Query] ${duration}ms: ${text.slice(0, 100)}`);
    }
    return result;
  }

  public async getClient(): Promise<PoolClient> {
    return await this.pool.connect();
  }

  public async checkHealth(): Promise<boolean> {
    try {
      const res = await this.pool.query('SELECT 1 AS healthy');
      return res.rows[0]?.healthy === 1;
    } catch (err) {
      console.error('PostgreSQL health check failed:', err);
      return false;
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
    console.log('PostgreSQL connection pool closed successfully.');
  }
}

export const db = DatabaseInfrastructure.getInstance();
