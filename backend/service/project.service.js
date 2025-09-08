const db = require('../models')
const Project = db.project

const createProject = async (params) => {
  const {
    title,
    cover,
    date,
    client,
    location,
    category,
    brief,
    mission,
    images,
  } = params

  const project = {
    title,
    cover,
    date,
    client,
    location,
    category,
    brief,
    mission,
    images,
  }

  const row = await Project.create(project)

  if (row) {
    return row
  }
  return null
}

const updateProjectById = async (projectId, updateBody) => {
  const {
    title,
    cover,
    date,
    client,
    location,
    category,
    brief,
    mission,
    images,
  } = updateBody

  const project = {
    title,
    cover,
    date,
    client,
    location,
    category,
    brief,
    mission,
    images,
  }

  const row = await Project.update(project, {
    where: { id: projectId },
  })
  return row
}

const getProjectById = async (id) => {
  return Project.findOne({ where: { id } })
}

const deleteProjectById = async (projectId) => {
  const project = await getProjectById(projectId)
  if (!project) return null
  await project.destroy()
  return project
}

module.exports = {
  createProject,
  getProjectById,
  updateProjectById,
  deleteProjectById
}
