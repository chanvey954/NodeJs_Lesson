// models/Faculty.js
import { DataTypes } from "sequelize";
import sequelize from "../db/db.js";

const Faculty = sequelize.define("Faculty", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

export default Faculty;
