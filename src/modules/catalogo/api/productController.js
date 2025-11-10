const usecase = require('../app/listProducts');
async function listHandler(req, res, next) {
  try {
    const products = await usecase.listProductsUseCase();
    res.json(products);
  } catch (err) { next(err); }
}
module.exports = { listHandler };
