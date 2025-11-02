import express from "express";
import multer from "multer";
import path from "path";
import {
  createStudent,
  deleteStudent,
  renderCreateForm,
  renderEditForm,
  renderStudents,
  updateStudent,
  renderStudentDetail,  
} from "../controllers/studentController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Routes
router.get("/", renderStudents);
router.get("/create", renderCreateForm);
router.post("/", upload.single("Image"), createStudent);
router.get("/:id/edit", renderEditForm);
router.post("/:id", upload.single("Image"), updateStudent);
router.post("/:id/delete", deleteStudent);
router.get("/:id", renderStudentDetail);


export default router;
