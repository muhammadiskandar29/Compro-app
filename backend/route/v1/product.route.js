const express = require('express')
const router = express.Router()
const productController = require('../../controller/product.controller') // Make sure you have a product controller
const auth = require('../../middleware/auth')
const { validate } = require('express-validation')
const productValidation = require('../../validations/product.validation') // Use the product validation rules

router
  .route('/')
  .post(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      productValidation.createProduct, // Use the product validation rules
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ),
    productController.createProduct
  )
  .get(validate(productValidation.getProducts), productController.getAllProduct)

router
  .route('/:id')
  .get(validate(productValidation.getProduct), productController.getProductById)
  .put(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      productValidation.updateProduct,
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ), // Use the product validation rules
    productController.updateProduct
  )
  .delete(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(productValidation.deleteProduct),
    productController.deleteProduct
  )

module.exports = router
