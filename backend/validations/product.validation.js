const { Joi } = require('express-validation');

const createProduct = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    price: Joi.string().required(),
    cover: Joi.string().required(),
    images: Joi.array().items(Joi.string()).required(),
    category: Joi.string().required(),
    condition: Joi.string().required(),
    tag: Joi.string().required(),
    weight: Joi.string().required(),
    link: Joi.string().required(),
    description: Joi.string().required(),
  }),
};

const getProduct = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
};

const getProducts = {
  query: Joi.object().keys({
    sort: Joi.string(),
    category: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const updateProduct = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
  body: Joi.object()
    .keys({
      title: Joi.string().required(),
      price: Joi.string().required(),
      cover: Joi.string().required(),
      images: Joi.array().items(Joi.string()).required(),
      category: Joi.string().required(),
      condition: Joi.string().required(),
      tag: Joi.string().required(),
      weight: Joi.string().required(),
      link: Joi.string().required(),
      description: Joi.string().required(),
    })
    .min(1),
};

const deleteProduct = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
};

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
