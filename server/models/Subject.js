const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Subject = sequelize.define("Subject", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: "#3b82f6", // Default blue
  },
  goalHours: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  studiedHours: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});

module.exports = Subject;
