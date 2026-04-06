const express = require("express");
const router = express.Router();
const College = require("../models/College");

/* =========================
   ✅ IMPORTANT ROUTES (TOP)
========================= */

// ALL colleges (admin)
router.get("/all", async (req, res) => {
  try {
    const colleges = await College.find().sort({ _id: -1 });
    res.json(colleges);
  } catch (err) {
    console.log("ALL ERROR:", err);
    res.status(500).json(err);
  }
});

// ONLY approved (website)
router.get("/", async (req, res) => {
  try {
    const colleges = await College.find({
      status: "approved",
    }).sort({ _id: -1 });
    res.json(colleges);
  } catch (err) {
    res.status(500).json(err);
  }
});

// pending (admin)
router.get("/pending/all", async (req, res) => {
  try {
    const colleges = await College.find({
      status: "pending",
    });
    res.json(colleges);
  } catch (err) {
    res.status(500).json(err);
  }
});

// user colleges
router.get("/user/:userId", async (req, res) => {
  try {
    const colleges = await College.find({
      userId: req.params.userId,
    }).sort({ _id: -1 });

    res.json(colleges);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* =========================
   ➕ ADD / UPDATE / DELETE
========================= */

// ADD
router.post("/add", async (req, res) => {
  try {
    const college = new College({
      ...req.body,
      status: req.body.addedBy === "admin" ? "approved" : "pending",
    });

    await college.save();
    res.json(college);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await College.findByIdAndDelete(req.params.id);
    res.json({ message: "College deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* =========================
   🔥 STATUS UPDATE (MAIN)
========================= */
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    await College.findByIdAndUpdate(req.params.id, {
      status: status,
    });

    res.json({ message: "Status updated" });
  } catch (err) {
    console.log("STATUS ERROR:", err);
    res.status(500).json(err);
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updatedCollege = await College.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        status: req.body.status || "pending",
      },
      { new: true }
    );

    res.json(updatedCollege);
  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ message: "Update failed" });
  }
});

/* =========================
   🎯 FILTER APIs
========================= */
router.get("/streams", async (req, res) => {
  try {
    const streams = await College.aggregate([
      { $match: { status: "approved" } },
      { $unwind: "$streams" },
      {
        $group: {
          _id: "$streams",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          name: "$_id",
          colleges: "$count",
          _id: 0,
        },
      },
      { $sort: { colleges: -1 } },
    ]);

    res.json(streams);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

router.get("/stream/:stream", async (req, res) => {
  const colleges = await College.find({
    streams: req.params.stream,
    status: "approved",
  });
  res.json(colleges);
});

router.get("/locations/:stream", async (req, res) => {
  const colleges = await College.find({
    streams: req.params.stream,
    status: "approved",
  });

  const states = new Set();

  colleges.forEach((c) => {
    const parts = c.location?.split(",");
    const state = parts.length > 1 ? parts[1].trim() : parts[0];
    states.add(state);
  });

  res.json(Array.from(states));
});

// COURSES BY STREAM
router.get("/courses/:stream", async (req, res) => {
  try {
    const colleges = await College.find({
      streams: req.params.stream,
      status: "approved",
    });

    let allCourses = [];

    colleges.forEach((c) => {
      if (c.courses && c.courses.length > 0) {
        allCourses.push(...c.courses);
      }
    });

    const uniqueCourses = [...new Set(allCourses)];

    res.json(uniqueCourses);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 🔍 SIMPLE GLOBAL SEARCH
router.get("/search/:query", async (req, res) => {
  try {
    const q = req.params.query.toLowerCase();

    const colleges = await College.find({
      status: "approved",
    });

    const results = colleges.filter((c) => {
      return (
        c.name?.toLowerCase().includes(q) ||
        c.location?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.streams?.some((s) => s.toLowerCase().includes(q)) ||
        c.courses?.some((course) => course.toLowerCase().includes(q))
      );
    });

    res.json(results);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 🔥 SMART SEARCH ROUTE
router.get("/smart-search/:query", async (req, res) => {
  try {
    const rawQuery = (req.params.query || "").trim();
    const q = rawQuery.toLowerCase();

    if (!q) {
      return res.json({ route: "/universities" });
    }

    const colleges = await College.find({ status: "approved" });

    const slugify = (text = "") =>
      text.toLowerCase().trim().replace(/\s+/g, "-");

    // 1. exact name match => detail page
    const exactMatch = colleges.find(
      (c) => c.name?.trim().toLowerCase() === q
    );

    if (exactMatch) {
      const base =
        exactMatch.type === "College" ? "/colleges" : "/universities";

      return res.json({
        route: `${base}/${slugify(exactMatch.name)}`,
      });
    }

    // 2. broad match
    const results = colleges.filter((c) => {
      return (
        c.name?.toLowerCase().includes(q) ||
        c.location?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.streams?.some((s) => s.toLowerCase().includes(q)) ||
        c.courses?.some((course) => course.toLowerCase().includes(q))
      );
    });

    if (!results.length) {
      return res.json({
        route: `/universities?search=${encodeURIComponent(rawQuery)}`,
      });
    }

    // 3. route according to first relevant result type
    const first = results[0];
    const base = first.type === "College" ? "/colleges" : "/universities";

    return res.json({
      route: `${base}?search=${encodeURIComponent(rawQuery)}`,
    });
  } catch (err) {
    console.log("SMART SEARCH ERROR:", err);
    res.status(500).json({
      route: `/universities?search=${encodeURIComponent(req.params.query || "")}`,
    });
  }
});

// 🔥 GET ALL STATES (GLOBAL)
router.get("/states/all", async (req, res) => {
  try {
    const colleges = await College.find({ status: "approved" });

    const states = new Set();

    colleges.forEach((c) => {
      const parts = c.location?.split(",");
      const state = parts.length > 1 ? parts[1].trim() : parts[0]?.trim();

      if (state) states.add(state);
    });

    res.json(Array.from(states));
  } catch (err) {
    res.status(500).json(err);
  }
});

/* =========================
   ⚠️ ALWAYS LAST
========================= */
router.get("/:id", async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    res.json(college);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;