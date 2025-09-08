const userRoute = require('./v1/user.route')
const authRoute = require('./v1/auth.route')
const helloRoute = require('./v1/hello.route')
const fileRoute = require('./v1/file.route')
const uploadRoute = require('./v1/upload.route')
const projectRoute = require('./v1/project.route')
const productRoute = require('./v1/product.route')
const newsRoute = require('./v1/news.route')
const clientRoute = require('./v1/client.route')

const routeManager = (app) => {
  // API V1 Routes
  app.use('/v1/', helloRoute)
  app.use('/v1/auth', authRoute)
  app.use('/v1/user', userRoute)
  app.use('/v1/file', fileRoute)
  app.use('/v1/upload', uploadRoute)
  app.use('/v1/project', projectRoute)
  app.use('/v1/product', productRoute)
  app.use('/v1/news', newsRoute)
  app.use('/v1/client', clientRoute)
}

module.exports = routeManager
