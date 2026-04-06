const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const path = require("path");
const multer = require("multer");

const app = express();


// ✅ CORS CONFIG (FINAL)
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://mycampusindia.com",
  "https://www.mycampusindia.com"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS not allowed"));
    }
  },
  credentials: true
}));


// ✅ MIDDLEWARE
app.use(express.json());


// ✅ API TEST ROUTE
app.get("/api", (req, res) => {
  res.send("API Running 🚀");
});


// ✅ FILE UPLOAD CONFIG
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// static folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// upload route
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    image: `https://api.mycampusindia.com/uploads/${req.file.filename}`
  });
});


// ✅ ROUTES IMPORT
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/colleges", require("./routes/collegeRoutes"));
app.use("/api/enquiries", require("./routes/enquiryRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/api/streams", require("./routes/streamRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/facilities", require("./routes/facilityRoutes"));
app.use("/api/placements", require("./routes/placementRoutes"));
app.use("/api/bloguser", require("./routes/bloguserRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/saved", require("./routes/savedRoutes"));
app.use("/api/siteusers", require("./routes/siteUserRoutes"));
app.use("/api/megamenu", require("./routes/megamenuRoutes"));
const researchRoutes = require("./routes/researchRoutes");
app.use("/api/research", researchRoutes);

// ✅ DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));


// ✅ SERVER START
const PORT = process.env.PORT || 4001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT} 🚀`);
});