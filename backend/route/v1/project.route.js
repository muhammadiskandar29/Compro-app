const express = require('express')
const router = express.Router()
const projectController = require('../../controller/project.controller')
const auth = require('../../middleware/auth')
const { validate } = require('express-validation')
const projectValidation = require('../../validations/project.validation')

router
  .route('/')
  .post(
    auth('getUsers'),
    validate(
      projectValidation.createProject,
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ),
    projectController.createProject
  )
  .get(validate(projectValidation.getProjects), projectController.getAllProject)

router
  .route('/:id')
  .get(validate(projectValidation.getProject), projectController.getProjectById)
  .put(
    auth('getUsers'),
    validate(
      projectValidation.updateProject,
      { keyByField: true, statusCode: 422 },
      { abortEarly: false }
    ),
    projectController.updateProject
  )
  .delete(
    auth('getUsers'),
    validate(projectValidation.deleteProject),
    projectController.deleteProject
  )

module.exports = router
