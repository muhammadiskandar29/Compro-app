// pagination.js
const getPagination = (page, size) => {
  const limit = size ? +size : 10
  const offset = page ? page * limit : 0

  return { limit, offset }
}

const getPagingData = (models, page, limit) => {
  const { count: total, rows: data } = models
  const currentPage = page ? +page : 0
  const currentPageFront = page ? +page + Number(1) : Number(1)
  const totalPages = Math.ceil(total / limit - Number(1))
  const totalPagesFront = Math.ceil(total / limit)

  return {
    data,
    pagination: {
      total,
      totalPages,
      totalPagesFront,
      currentPage,
      currentPageFront,
    },
  }
}

module.exports = {
  getPagination,
  getPagingData,
}
