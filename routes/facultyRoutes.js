// routes/facultyRoutes.js
import express from "express";
import {
  createFaculty,
  deleteFaculty,
  renderCreateForm,
  renderEditForm,
  renderFaculties,
  updateFaculty,
} from "../controllers/facultyController.js";

const router = express.Router();

router.get("/", renderFaculties);
router.get("/create", renderCreateForm);
router.post("/", createFaculty);
router.get("/:id/edit", renderEditForm);
router.post("/:id", updateFaculty);
router.post("/:id/delete", deleteFaculty);

export default router;
