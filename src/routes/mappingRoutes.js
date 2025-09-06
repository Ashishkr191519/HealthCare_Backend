const express = require('express');
const {
  createMapping,
  getAllMappings,
  getPatientMappings,
  deleteMapping
} = require('../controllers/mappingController');
const { protect } = require('../middlewares/auth');
const { mappingValidation, uuidValidation } = require('../middlewares/validation');

const router = express.Router();

// Protect all routes
router.use(protect);

router
  .route('/')
  .post(mappingValidation, createMapping)
  .get(getAllMappings);

router.get('/:patient_id', uuidValidation, getPatientMappings);
router.delete('/:id', uuidValidation, deleteMapping);

module.exports = router;