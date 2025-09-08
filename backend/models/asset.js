'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class asset extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  asset.init({
    name: {
      type: DataTypes.STRING
    },
    url: {
      type: DataTypes.STRING
    },
    assets_id: {
      type: DataTypes.STRING, // Use BIGINT for timestamp-based unique IDs
      unique: true,
      allowNull: false
    },
  }, {
    sequelize,
    modelName: 'asset',
  });
  return asset;
};