const express = require("express");
const router = express.Router();
const MegaMenu = require("../models/MegaMenu");


router.post("/add", async (req, res) => {
  try {
    const { stream, state, topColleges, popularColleges } = req.body;

    const menu = await MegaMenu.findOneAndUpdate(
      { stream, state }, // 🔥 unique combination
      {
        stream,
        state,
        topColleges,
        popularColleges
      },
      { upsert: true, new: true } // create OR update
    );

    res.json(menu);

  } catch (err) {
    res.status(500).json(err);
  }
});


router.get("/", async (req, res) => {
  const data = await MegaMenu.find()
    .populate("topColleges")
    .populate("popularColleges");

  res.json(data);
});


router.get("/stream/:stream", async (req, res) => {
  try {
    const { state } = req.query; // 👈 ADD THIS

    const College = require("../models/College");

    const colleges = await College.find({
      streams: req.params.stream,
    });

    const locations = {};

    colleges.forEach((c) => {
      const parts = c.location?.split(",");
      const st =
        parts.length > 1 ? parts[1].trim() : parts[0]?.trim();

      if (!locations[st]) {
        locations[st] = [];
      }

      locations[st].push(c);
    });

    // 🔥 ONLY ONE MENU (stream + state)
    const menu = await MegaMenu.findOne({
      stream: req.params.stream,
      state: state || Object.keys(locations)[0], // fallback
    })
      .populate("topColleges")
      .populate("popularColleges");

    res.json({
      locations,
      popular: menu ? menu.popularColleges : [],
      top: menu ? menu.topColleges : [],
    });
  } catch (err) {
    res.status(500).json(err);
  }
});


module.exports = router;