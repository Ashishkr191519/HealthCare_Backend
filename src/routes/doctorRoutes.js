const express = require('express');
const {
  createDoctor,
  getAllDoctors,
  getDoctor,
  updateDoctor,
  deleteDoctor
} = require('../controllers/doctorController');
const { protect } = require('../middlewares/auth');
const { doctorValidation, uuidValidation } = require('../middlewares/validation');

const router = express.Router();

// Protect all routes
router.use(protect);

router
  .route('/')
  .post(doctorValidation, createDoctor)
  .get(getAllDoctors);

router
  .route('/:id')
  .get(uuidValidation, getDoctor)
  .put([...uuidValidation, ...doctorValidation], updateDoctor)
  .delete(uuidValidation, deleteDoctor);

module.exports = router;