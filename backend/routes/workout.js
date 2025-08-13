const express = require("express");
const {
  createWorkout,
  getWorkout,
  getWorkouts,
  deleteWorkout,
  updateWorkout,
} = require("../controllers/workoutController");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();
router.use(requireAuth);

router.get("/", getWorkouts);

//GET A SINGLE WORKOUT
router.get("/:id", getWorkout);

//POST A WORKOUT
router.post("/", createWorkout);

//DELETE A WORKOUT
router.delete("/:id", deleteWorkout);

//UPDATE A WORKOUT
router.patch("/:id", updateWorkout);

module.exports = router;
