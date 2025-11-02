import fs from "fs";
import path from "path";
import Faculty from "../models/Faculty.js";
import Student from "../models/Student.js";

// Render list of students
export const renderStudents = async (req, res) => {
  try {
    // include Faculty table
    const students = await Student.findAll({
      include: { model: Faculty, attributes: ["name"] },
    });
    res.render("index", { title: "Students", students });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch students");
  }
};

export const renderStudentDetail = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      include: Faculty,
    });

    if (!student) {
      return res.status(404).send("Student not found");
    }

    res.render("detail", {
      title: "Student Detail",
      student,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading student detail");
  }
};

// Render create form
export const renderCreateForm = async (req, res) => {
  const faculties = await Faculty.findAll();
  res.render("create", { title: "Create Student", faculties });
};

// Handle create student
export const createStudent = async (req, res) => {
  try {
    const { fullname, studentId, gender, dob, phone, facultyId } = req.body;
    const Image = req.file ? `/uploads/${req.file.filename}` : null;

    await Student.create({
      fullname,
      studentId,
      gender,
      dob,
      phone,
      Image,
      facultyId,
    });
    res.redirect("/students");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to create student");
  }
};

// Render edit form
export const renderEditForm = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");

    const faculties = await Faculty.findAll();
    res.render("edit", { title: "Edit Student", student, faculties });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch student");
  }
};

// Handle update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");

    const { fullname, studentId, gender, dob, phone, facultyId } = req.body;

    if (req.file && student.Image) {
      const oldPath = path.join("public", student.Image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const Image = req.file ? `/uploads/${req.file.filename}` : student.Image;

    await student.update({
      fullname,
      studentId,
      gender,
      dob,
      phone,
      Image,
      facultyId,
    });
    res.redirect("/students");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to update student");
  }
};

// Delete student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");

    if (student.Image) {
      const imgPath = path.join("public", student.Image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await student.destroy();
    res.redirect("/students");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to delete student");
  }
};
