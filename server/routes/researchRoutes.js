const express = require("express");
const router = express.Router();
const ResearchPage = require("../models/ResearchPage");

// GET ALL
router.get("/", async (req, res) => {
  const data = await ResearchPage.find();
  res.json(data);
});

// GET SINGLE
router.get("/:slug", async (req, res) => {
  const page = await ResearchPage.findOne({ slug: req.params.slug });
  res.json(page);
});

// ADD / UPDATE
router.post("/add", async (req, res) => {
  const { title, slug, category, description, content } = req.body;

  const page = await ResearchPage.findOneAndUpdate(
    { slug },
    { title, slug, category, description, content },
    { upsert: true, new: true }
  );

  res.json(page);
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await ResearchPage.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        slug: req.body.title
          .toLowerCase()
          .replace(/\//g, "-")
          .replace(/\s+/g, "-")
          .replace(/[^\w-]+/g, ""),
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await ResearchPage.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;