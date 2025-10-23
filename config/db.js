const { Pool } = require("pg");

// PostgreSQL connection pool
const pool = new Pool({
  user: "ecomdb_user",
  host: "localhost",
  database: "Ecom",
  password: "123456",
  port: 5432,
});

module.exports = pool;