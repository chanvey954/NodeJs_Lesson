import express from "express";
import userRoute from "./routes/userRoute.js";

const app = express();

// Middleware

// serve static files from 'public' folder
app.use(express.static('public'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); // serve static files (css, js)

// Set template engine
app.set("view engine", "ejs");
app.set("views", "./views");

// Routes
app.use("/user", userRoute);

// Home route
app.get("/", (req, res) => {
  res.render("index", { title: "Home Page" });
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
