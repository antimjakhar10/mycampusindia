const axios = require("axios");
const mongoose = require("mongoose");
require("dotenv").config();

const College = require("./models/College");
const Course = require("./models/Course");
const Blog = require("./models/Blog");

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {

     // 🧹 PURANA DATA DELETE
    await College.deleteMany();
    await Course.deleteMany();
    await Blog.deleteMany();
    
    // 🔥 colleges
    const colleges = await axios.get("https://shiksha18.onrender.com/api/colleges");
    await College.insertMany(colleges.data);

    // 🔥 courses
    const courses = await axios.get("https://shiksha18.onrender.com/api/courses");
    await Course.insertMany(courses.data);

    // 🔥 blogs
    const blogs = await axios.get("https://shiksha18.onrender.com/api/blogs");
    await Blog.insertMany(blogs.data);

    console.log("✅ ALL DATA IMPORTED");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();