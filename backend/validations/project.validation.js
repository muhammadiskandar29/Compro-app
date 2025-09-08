const { Joi } = require('express-validation')

const createProject = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    cover: Joi.string().required(), // Single string
    date: Joi.string().required(),
    client: Joi.string().required(),
    location: Joi.string().required(),
    category: Joi.string().required(),
    brief: Joi.string().required(),
    mission: Joi.string().required(),
    images: Joi.array().items(Joi.string()).required(), // Array of strings
  }),
};

const getProject = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

const getProjects = {
  query: Joi.object().keys({
    sort: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
}

const updateProject = {
  params: Joi.object().keys({
    id: Joi.required(),
  }),
  body: Joi.object()
    .keys({
      title: Joi.string().required(),
      cover: Joi.string().required(),
      date: Joi.string().required(),
      client: Joi.string().required(),
      location: Joi.string().required(),
      category: Joi.string().required(),
      brief: Joi.string().required(),
      mission: Joi.string().required(),
      images: Joi.array().items(Joi.string()).required(), // Array of strings
    })
    .min(1),
}

const deleteProject = {
  params: Joi.object().keys({
    id: Joi.string(),
  }),
}

module.exports = {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject
}
