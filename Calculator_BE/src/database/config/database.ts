import dotenv from 'dotenv';

dotenv.config();

export interface IDatabaseConfig {
  host: string;
  port: number;
  username: string;
  password?: string;
  database: string;
  dialect: 'mysql';
}

export const dbConfig: IDatabaseConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'basic_calculator_db',
  dialect: 'mysql',
};
