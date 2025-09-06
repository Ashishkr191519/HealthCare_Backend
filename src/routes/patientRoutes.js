const express = require("express");
const {
  createPatient,
  getAllPatients,
  getPatient,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");
const { protect } = require("../middlewares/auth");
const {
  patientValidation,
  uuidValidation,
} = require("../middlewares/validation");

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").post(patientValidation, createPatient).get(getAllPatients);

router
  .route("/:id")
  .get(uuidValidation, getPatient)
  .put([...uuidValidation, ...patientValidation], updatePatient)
  .delete(uuidValidation, deletePatient);

module.exports = router;
