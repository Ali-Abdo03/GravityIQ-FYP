import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'gravitiq',  // or your DB name if you changed it
  password: '',          // if you have a password, add it here
  port: 5432,
});

export default pool;
