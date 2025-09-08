const db = require("../models");
const Project = db.project;
const Asset = db.asset;
const projectServices = require("../service/project.service");
const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");

const Op = db.Sequelize.Op;

const getPagination = (page, size) => {
  const page_ = page <= 0 ? 0 : page - 1;
  const limit = size ? +size : 10;
  const offset = page_ ? page_ * limit : 0;
  return { limit, offset };
};

const getPagingData = (data, page, limit) => {
  const { count: total, rows } = data;
  const current_page = page <= 0 ? 1 : page;
  const total_page = Math.ceil(total / limit);

  return {
    meta: {
      total,
      limit,
      current_page,
      total_page,
    },
    data: rows,
  };
};

const createProject = catchAsync(async (req, res) => {
  const created = await projectServices.createProject(req.body);
  if (created) {
    res.status(httpStatus.CREATED).send({
      status: "SUCCESS",
      code: httpStatus.CREATED,
      data: created,
    });
    return;
  }
  res.status(httpStatus.CONFLICT).send({
    message: "Project already exists",
  });
});

const updateProject = catchAsync(async (req, res) => {
  const updated = await projectServices.updateProjectById(req.params.id, req.body);
  const project = await projectServices.getProjectById(req.params.id);

  if (!updated || !project) {
    res.send({
      message: "Project not found",
    });
    return;
  }
  res.status(httpStatus.OK).send({
    status: "SUCCESS",
    code: httpStatus.OK,
    data: project,
  });
});

const deleteProject = catchAsync(async (req, res) => {
  const deleted = await projectServices.deleteProjectById(req.params.id);
  if (!deleted) {
    res.send({
      message: "Project not found",
    });
  }
  res.status(httpStatus.NO_CONTENT).send();
});

const getProjectById = catchAsync(async (req, res) => {
  const project = await projectServices.getProjectById(req.params.id);

  if (!project) {
    return res.status(httpStatus.NOT_FOUND).json({
      message: "Project not found",
    });
  }

  const assets = await Asset.findAll();

  const matchingAsset = assets.find(asset => project.cover === asset.assets_id);

  if (matchingAsset) {
    project.cover = matchingAsset.name;
  }

  try {
    project.images = JSON.parse(project.images);

    if (Array.isArray(project.images)) {
      project.images = project.images.map(image => {
        const imageMatchingAsset = assets.find(asset => image === asset.assets_id);
        return imageMatchingAsset ? imageMatchingAsset.name : image;
      });
    } else {
      console.error("Invalid project.images data:", project.images);
    }
  } catch (error) {
    console.error("Error parsing project.images:", error);
  }
  
  res.status(httpStatus.OK).json({
    status: "SUCCESS",
    code: httpStatus.OK,
    data: project,
  });
});

const getAllProject = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.limit) || 10;
  const { limit, offset } = getPagination(page, size);
  const sort = req.query.sort || 'date_asc';
  const sortOrder = sort === 'date_desc' ? ['date', 'DESC'] : ['date', 'ASC'];

  try {
    const projects = await Project.findAndCountAll({ 
      limit, 
      offset,
      order: [sortOrder]
    });

    const assets = await Asset.findAll();

    const responseData = projects.rows.map((project) => {
      const matchingAsset = assets.find(asset => project.cover === asset.assets_id);

      if (matchingAsset) {
        project.cover = matchingAsset.name;
      }

      try {
        project.images = JSON.parse(project.images);

        if (Array.isArray(project.images)) {
          project.images = project.images.map(image => {
            const imageMatchingAsset = assets.find(asset => image === asset.assets_id);
            return imageMatchingAsset ? imageMatchingAsset.name : image;
          });
        } else {
          console.error("Invalid project.images data:", project.images);
        }
      } catch (error) {
        console.error("Error parsing project.images:", error);
      }

      return project;
    });

    const response = getPagingData({ count: projects.count, rows: responseData }, page, limit);
    res.status(httpStatus.OK).send({
      status: "SUCCESS",
      code: httpStatus.OK,
      ...response,
    });
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred.",
    });
  }
});

module.exports = {
  createProject,
  getAllProject,
  getProjectById,
  updateProject,
  deleteProject,
};
