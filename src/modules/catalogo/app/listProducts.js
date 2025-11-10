const repo = require('../infra/productRepository');
async function listProductsUseCase() {
  return await repo.listProducts();
}
module.exports = { listProductsUseCase };
