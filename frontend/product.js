'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  product.init({
    title: DataTypes.STRING,
    price: DataTypes.STRING,
    cover: DataTypes.STRING,
    images: DataTypes.JSON,
    category: DataTypes.STRING,
    condition: DataTypes.STRING,
    tag: DataTypes.STRING,
    weight: DataTypes.STRING,
    link: DataTypes.STRING,
    description: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'product',
  });
  return product;
};