const db = require('../models')
const Client = db.client // Assuming you have a "client" model
const Asset = db.asset // Assuming you have an "asset" model
const httpStatus = require('http-status')
const catchAsync = require('../utils/catchAsync')
const clientServices = require('../service/client.service')

const Op = db.Sequelize.Op
const getPagination = (page, size) => {
  const page_ = page <= 0 ? 0 : page - 1
  const limit = size ? +size : 30
  const offset = page_ ? page_ * limit : 0
  return { limit, offset }
}

const getPagingData = (data, page, limit, responseData) => {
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
    data: responseData,
  }
}
const createClient = catchAsync(async (req, res) => {
  const created = await clientServices.createClient(req.body)
  if (created) {
    res.status(httpStatus.CREATED).send({
      status: 'SUCCESS',
      code: httpStatus.CREATED,
      data: created,
    })
  } else {
    res.status(httpStatus.CONFLICT).send({
      message: 'Client already exists',
    })
  }
})

const updateClient = catchAsync(async (req, res) => {
  const updated = await clientServices.updateClientById(req.params.id, req.body)
  if (!updated) {
    res.send({
      message: 'Client not found',
    })
  } else {
    const client = await clientServices.getClientById(req.params.id)
    res.status(httpStatus.OK).send({
      status: 'SUCCESS',
      code: httpStatus.OK,
      data: client,
    })
  }
})

const deleteClient = catchAsync(async (req, res) => {
  const deleted = await clientServices.deleteClientById(req.params.id)
  if (!deleted) {
    res.send({
      message: 'Client not found',
    })
  } else {
    res.status(httpStatus.NO_CONTENT).send()
  }
})

const getClientById = catchAsync(async (req, res) => {
  const client = await clientServices.getClientById(req.params.id)

  if (!client) {
    return res.status(httpStatus.NOT_FOUND).json({
      message: 'Client not found',
    })
  }

  const assets = await Asset.findAll()

  const matchingAsset = assets.find((asset) => client.cover === asset.assets_id)

  if (matchingAsset) {
    client.cover = matchingAsset.name
  }

  res.status(httpStatus.OK).json({
    status: 'SUCCESS',
    code: httpStatus.OK,
    data: client,
  })
})

const getAllClients = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page)
  const size = parseInt(req.query.limit)
  const { limit, offset } = getPagination(page, size)

  try {
    const clients = await Client.findAndCountAll({ limit, offset })
    const assets = await Asset.findAll()

    const responseData = clients.rows.map((client) => {
      const matchingAsset = assets.find(
        (asset) => client.cover === asset.assets_id
      )

      if (matchingAsset) {
        client.cover = matchingAsset.name
      }

      return client
    })

    const response = getPagingData(clients, page, limit, responseData)
    res.status(httpStatus.OK).send({
      status: 'SUCCESS',
      code: httpStatus.OK,
      ...response,
    })
  } catch (err) {
    res.status(500).send({
      message: err.message || 'Some error occurred.',
    })
  }
})

module.exports = {
  createClient,
  updateClient,
  deleteClient,
  getClientById,
  getAllClients,
}
