const db = require('../models')
const News = db.news
const httpStatus = require('http-status')
const catchAsync = require('../utils/catchAsync')
const newsServices = require('../service/news.service')

const Op = db.Sequelize.Op
const getPagination = (page, size) => {
  const page_ = page <= 0 ? 0 : page - 1
  const limit = size ? +size : 10
  const offset = page_ ? page_ * limit : 0
  return { limit, offset }
}

const getPagingData = (data, page, limit) => {
  const { count: total, rows } = data
  const current_page = page <= 0 ? 1 : page
  const total_page = Math.ceil(total / limit)

  return {
    meta: {
      total,
      limit,
      current_page,
      total_page,
    },
    data: data.rows,
  }
}

const createNews = catchAsync(async (req, res) => {
  const created = await newsServices.createNews(req.body)
  if (created) {
    res.status(httpStatus.CREATED).send({
      status: 'SUCCESS',
      code: httpStatus.CREATED,
      data: created,
    })
  } else {
    res.status(httpStatus.CONFLICT).send({
      message: 'News already exists',
    })
  }
})

const updateNews = catchAsync(async (req, res) => {
  const updated = await newsServices.updateNewsById(req.params.id, req.body)
  if (!updated) {
    res.send({
      message: 'News not found',
    })
  } else {
    const news = await newsServices.getNewsById(req.params.id)
    res.status(httpStatus.OK).send({
      status: 'SUCCESS',
      code: httpStatus.OK,
      data: news,
    })
  }
})

const deleteNews = catchAsync(async (req, res) => {
  const deleted = await newsServices.deleteNewsById(req.params.id)
  if (!deleted) {
    res.send({
      message: 'News not found',
    })
  } else {
    res.status(httpStatus.NO_CONTENT).send()
  }
})

const getNewsById = catchAsync(async (req, res) => {
  const news = await newsServices.getNewsById(req.params.id)

  if (!news) {
    return res.status(httpStatus.NOT_FOUND).json({
      message: 'News not found',
    })
  }

  res.status(httpStatus.OK).json({
    status: 'SUCCESS',
    code: httpStatus.OK,
    data: news,
  })
})

const getAllNews = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page)
  const size = parseInt(req.query.limit)
  const { limit, offset } = getPagination(page, size)

  News.findAndCountAll({ limit, offset })
    .then((data) => {
      const response = getPagingData(data, page, limit)
      res.status(httpStatus.OK).send({
        status: 'SUCCESS',
        code: httpStatus.OK,
        ...response,
      })
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || 'Some error occurred.',
      })
    })
})

module.exports = {
  createNews,
  updateNews,
  deleteNews,
  getNewsById,
  getAllNews,
}
