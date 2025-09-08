const express = require('express');
const router = express.Router();
const clientController = require('../../controller/client.controller'); // Replace with the correct path to your client controller
const auth = require('../../middleware/auth');
const { validate } = require('express-validation');
const clientValidation = require('../../validations/client.validation'); // Use the client validation rules

router
  .route('/')
  .post(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      clientValidation.createClient, // Use the client validation rules
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ),
    clientController.createClient
  )
  .get(validate(clientValidation.getClientList), clientController.getAllClients);

router
  .route('/:id')
  .get(validate(clientValidation.getClient), clientController.getClientById)
  .put(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(
      clientValidation.updateClient,
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ), // Use the client validation rules
    clientController.updateClient
  )
  .delete(
    auth('getUsers'), // Replace with the appropriate authentication middleware
    validate(clientValidation.deleteClient),
    clientController.deleteClient
  );

module.exports = router;
