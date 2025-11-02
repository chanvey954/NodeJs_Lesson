import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import path from "path";
import { fileURLToPath } from "url";

import sequelize from "./db/db.js"; // Sequelize instance
import facultyRoutes from "./routes/facultyRoutes.js"; // <-- import faculty routes
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressEjsLayouts);

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("home", { title: "Dashboard" });
});

// Mount student and faculty routes
app.use("/students", studentRoutes);
app.use("/faculties", facultyRoutes); // <-- mount faculty routes

// Database connection and sync
try {
  await sequelize.authenticate();
  console.log("Database connected successfully");
} catch (error) {
  console.error("Unable to connect to database:", error);
}

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database & tables synced");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("Failed to sync database:", err));
