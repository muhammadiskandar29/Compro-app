const express = require('express')
const router = express.Router()
const newsController = require('../../controller/news.controller') // Replace with the correct path to your news controller
const auth = require('../../middleware/auth')
const { validate } = require('express-validation')
const newsValidation = require('../../validations/news.validation') // Use the news validation rules

router
  .route('/')
  .post(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      newsValidation.createNews, // Use the product validation rules
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ),
    newsController.createNews
  )
  .get(validate(newsValidation.getNewsList), newsController.getAllNews)


router
  .route('/:id')
  .get(validate(newsValidation.getNews), newsController.getNewsById)
  .put(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      newsValidation.updateNews,
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ), // Use the news validation rules
    newsController.updateNews
  )
  .delete(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(newsValidation.deleteNews),
    newsController.deleteNews
  )

module.exports = router
