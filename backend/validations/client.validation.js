const { Joi } = require('express-validation');

const createClient = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    location: Joi.string().required(),
    cover: Joi.string().required(),
  }),
}

const getClientList = {
  query: Joi.object().keys({
    sort: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
}

const getClient = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

const updateClient = {
  params: Joi.object().keys({
    id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    name: Joi.string().required(),
    location: Joi.string().required(),
    cover: Joi.string().required(),
  }),
}

const deleteClient = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

module.exports = {
  createClient,
  getClient,
  updateClient,
  deleteClient,
  getClientList,
}
