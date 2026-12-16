import dotenv from 'dotenv';
import pkg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, 'utils', '.env') });

const { Pool, types} = pkg;

types.setTypeParser(1082, (val) => val); // Parse date as string

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

pool.on('connect', () => {
    console.log('Connected to Neon database'); 
});

pool.on('error', (err) => {
    console.error('Unexpected Postgress error', err);
    process.exit(-1);
});

export default pool;
