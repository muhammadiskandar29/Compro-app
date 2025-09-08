const db = require("../models");
const Product = db.product; // Assuming you have a "product" model
const Asset = db.asset; // Assuming you have an "asset" model
const productServices = require("../service/product.service"); // Create the product service if not already done
const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");

const Op = db.Sequelize.Op;
const getPagination = (page, size) => {
  const page_ = page <= 0 ? 0 : page - 1;
  const limit = size ? +size : 10;
  const offset = page_ ? page_ * limit : 0;
  return { limit, offset };
};

const getPagingData = (data, page, limit, responseData) => {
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
    data: responseData,
  };
};

const parseAndMapImages = (data, assets) => {
  try {
    const parsedData = JSON.parse(data);

    if (Array.isArray(parsedData)) {
      return parsedData.map((image) => {
        const imageMatchingAsset = assets.find(
          (asset) => image === asset.assets_id
        );
        return imageMatchingAsset ? imageMatchingAsset.name : image;
      });
    } else {
      console.error("Invalid image data:", data);
      return data; // Return the original data if it's not a valid array
    }
  } catch (error) {
    console.error("Error parsing image data:", error);
    return data; // Return the original data in case of a parsing error
  }
};

const createProduct = catchAsync(async (req, res) => {
  const created = await productServices.createProduct(req.body);
  if (created) {
    res.status(httpStatus.CREATED).send({
      status: "SUCCESS",
      code: httpStatus.CREATED,
      data: created,
    });
  } else {
    res.status(httpStatus.CONFLICT).send({
      message: "Product already exists",
    });
  }
});

const updateProduct = catchAsync(async (req, res) => {
  const updated = await productServices.updateProductById(
    req.params.id,
    req.body
  );

  const product = await productServices.getProductById(req.params.id);

  if (!updated || !product) {
    res.send({
      message: "Product not found",
    });
  }
  res.status(httpStatus.OK).send({
    status: "SUCCESS",
    code: httpStatus.OK,
    data: product,
  });
});

const deleteProduct = catchAsync(async (req, res) => {
  const deleted = await productServices.deleteProductById(req.params.id);
  if (!deleted) {
    res.send({
      message: "Product not found",
    });
  } else {
    res.status(httpStatus.NO_CONTENT).send();
  }
});

const getProductById = catchAsync(async (req, res) => {
  const product = await productServices.getProductById(req.params.id);

  if (!product) {
    return res.status(httpStatus.NOT_FOUND).json({
      message: "Product not found",
    });
  }

  const assets = await Asset.findAll();

  const matchingAsset = assets.find(
    (asset) => product.cover === asset.assets_id
  );

  if (matchingAsset) {
    product.cover = matchingAsset.name;
  }

  product.images = parseAndMapImages(product.images, assets);

  res.status(httpStatus.OK).json({
    status: "SUCCESS",
    code: httpStatus.OK,
    data: product,
  });
});

const getAllProduct = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.limit) || 10;
  const { limit, offset } = getPagination(page, size);
  const category = req.query.category; // Extract category from query params

  try {
    let products;
    if (category) {
      // If category is provided, filter products by category
      products = await Product.findAndCountAll({ 
        where: { category }, // Filter by category
        limit, 
        offset 
      });
    } else {
      // If category is not provided, fetch all products
      products = await Product.findAndCountAll({ limit, offset });
    }

    const assets = await Asset.findAll();

    const responseData = products.rows.map((product) => {
      const matchingAsset = assets.find(
        (asset) => product.cover === asset.assets_id
      );

      if (matchingAsset) {
        product.cover = matchingAsset.name;
      }

      product.images = parseAndMapImages(product.images, assets);

      return product;
    });

    const response = getPagingData(products, page, limit, responseData);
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
  createProduct,
  getAllProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
