const { Joi } = require('express-validation')

const createNews = {
  body: Joi.object().keys({
    news: Joi.string().required(),
    link: Joi.string().required(),
  }),
}

const getNewsList = {
  query: Joi.object().keys({
    sort: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
}

const getNews = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

const updateNews = {
  params: Joi.object().keys({
    id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    news: Joi.string().required(),
    link: Joi.string().required(),
  }),
}

const deleteNews = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

module.exports = {
  createNews,
  getNews,
  updateNews,
  deleteNews,
  getNewsList,
}
