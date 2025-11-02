// controllers/facultyController.js
import Faculty from "../models/Faculty.js";

export const renderFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.findAll();
    res.render("faculty/index", { title: "Faculties", faculties });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load faculties");
  }
};

export const renderCreateForm = (req, res) => {
  res.render("faculty/create", { title: "Create Faculty" });
};

export const createFaculty = async (req, res) => {
  try {
    const { name, description } = req.body;
    await Faculty.create({ name, description });
    res.redirect("/faculties");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to create faculty");
  }
};

export const renderEditForm = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id);
    if (!faculty) return res.status(404).send("Faculty not found");
    res.render("faculty/edit", { title: "Edit Faculty", faculty });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load faculty");
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id);
    if (!faculty) return res.status(404).send("Faculty not found");
    await faculty.update(req.body);
    res.redirect("/faculties");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to update faculty");
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id);
    if (!faculty) return res.status(404).send("Faculty not found");
    await faculty.destroy();
    res.redirect("/faculties");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to delete faculty");
  }
};
