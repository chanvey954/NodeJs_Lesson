import { DataTypes } from "sequelize";
import sequelize from "../db/db.js";
import Faculty from "./Faculty.js";

const Student = sequelize.define("Student", {
  fullname: { type: DataTypes.STRING, allowNull: false },
  studentId: { type: DataTypes.STRING, allowNull: false, unique: true },
  gender: { type: DataTypes.STRING, allowNull: false },
  dob: { type: DataTypes.DATEONLY },
  phone: { type: DataTypes.STRING },
  Image: { type: DataTypes.STRING, allowNull: true },
});

Student.belongsTo(Faculty, { foreignKey: "facultyId" });
Faculty.hasMany(Student, { foreignKey: "facultyId" });

export default Student;
