import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [__dirname + '/src/**/*.entity.{ts,js}'],

  // This single flag is what tells TypeORM:
  //   Look at all my @Entity() classes, Compare them to the database schem
  //   Create tables if they don’t exist,
  //   Add missing columns,
  //   Update column types,
  //   Create relations
  synchronize: true, // dev only; use migrations in prod
  logging: ['query', 'warn', 'error', 'info']
});