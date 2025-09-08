const db = require('../models');
const Product = db.product; // Assuming you have a "product" model

const createProduct = async (params) => {
  const {
    title,
    price,
    cover,
    images,
    category,
    condition,
    tag,
    weight,
    link,
    description,
  } = params;

  const product = {
    title,
    price,
    cover,
    images,
    category,
    condition,
    tag,
    weight,
    link,
    description,
  };

  const row = await Product.create(product);

  if (row) {
    return row;
  }
  return null;
};

const updateProductById = async (productId, updateBody) => {
  const {
    title,
    price,
    cover,
    images,
    category,
    condition,
    tag,
    weight,
    link,
    description,
  } = updateBody;

  const product = {
    title,
    price,
    cover,
    images,
    category,
    condition,
    tag,
    weight,
    link,
    description,
  };

  const row = await Product.update(product, {
    where: { id: productId },
  });
  return row;
};

const getProductById = async (id) => {
  return Product.findOne({ where: { id } });
};

const deleteProductById = async (productId) => {
  const product = await getProductById(productId);
  if (!product) return null;
  await product.destroy();
  return product;
};

module.exports = {
  createProduct,
  getProductById,
  updateProductById,
  deleteProductById,
};
