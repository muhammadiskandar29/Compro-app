'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class project extends Model {
    static associate(models) {
    }
  }

  project.init(
    {
      title: DataTypes.STRING,
      cover: DataTypes.STRING,
      date: DataTypes.STRING,
      client: DataTypes.STRING,
      location: DataTypes.STRING,
      category: DataTypes.STRING,
      brief: DataTypes.STRING,
      mission: DataTypes.STRING,
      images: DataTypes.JSON,
    },
    {
      sequelize,
      modelName: 'project',
    }
  );

  return project;
}
