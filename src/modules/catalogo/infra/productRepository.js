const pool = require('../../../shared/db');
async function listProducts() {
  const { rows } = await pool.query('SELECT id, name, sku, price, stock FROM products');
  return rows;
}
module.exports = { listProducts };
