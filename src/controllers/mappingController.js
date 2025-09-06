const { validationResult } = require('express-validator');
const { PatientDoctorMapping, Patient, Doctor } = require('../models');
const { AppError } = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

const createMapping = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const { patientId, doctorId, notes } = req.body;

  // Check if patient exists and belongs to the authenticated user
  const patient = await Patient.findOne({
    where: { 
      id: patientId,
      createdById: req.user.id 
    }
  });

  if (!patient) {
    return next(new AppError('Patient not found or you do not have access to this patient', 404));
  }

  // Check if doctor exists
  const doctor = await Doctor.findByPk(doctorId);
  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  // Check if mapping already exists
  const existingMapping = await PatientDoctorMapping.findOne({
    where: { 
      patientId, 
      doctorId, 
      status: 'active' 
    }
  });

  if (existingMapping) {
    return next(new AppError('This doctor is already assigned to the patient', 400));
  }

  const mapping = await PatientDoctorMapping.create({
    patientId,
    doctorId,
    notes
  });

  const mappingWithDetails = await PatientDoctorMapping.findByPk(mapping.id, {
    include: [
      {
        model: Patient,
        as: 'patient',
        attributes: ['id', 'firstName', 'lastName', 'email']
      },
      {
        model: Doctor,
        as: 'doctor',
        attributes: ['id', 'firstName', 'lastName', 'specialization']
      }
    ]
  });

  res.status(201).json({
    status: 'success',
    data: {
      mapping: mappingWithDetails
    }
  });
});

const getAllMappings = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, status = 'active' } = req.query;
  const offset = (page - 1) * limit;

  // Get all patients created by the authenticated user
  const userPatients = await Patient.findAll({
    where: { createdById: req.user.id },
    attributes: ['id']
  });

  const patientIds = userPatients.map(patient => patient.id);

  const mappings = await PatientDoctorMapping.findAndCountAll({
    where: { 
      patientId: patientIds,
      status 
    },
    include: [
      {
        model: Patient,
        as: 'patient',
        attributes: ['id', 'firstName', 'lastName', 'email']
      },
      {
        model: Doctor,
        as: 'doctor',
        attributes: ['id', 'firstName', 'lastName', 'specialization']
      }
    ],
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['createdAt', 'DESC']]
  });

  res.status(200).json({
    status: 'success',
    results: mappings.count,
    pagination: {
      page: parseInt(page),
      pages: Math.ceil(mappings.count / limit),
      total: mappings.count
    },
    data: {
      mappings: mappings.rows
    }
  });
});

const getPatientMappings = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const { patient_id } = req.params;

  // Check if patient exists and belongs to the authenticated user
  const patient = await Patient.findOne({
    where: { 
      id: patient_id,
      createdById: req.user.id 
    }
  });

  if (!patient) {
    return next(new AppError('Patient not found or you do not have access to this patient', 404));
  }

  const mappings = await PatientDoctorMapping.findAll({
    where: { 
      patientId: patient_id,
      status: 'active'
    },
    include: [
      {
        model: Doctor,
        as: 'doctor',
        attributes: ['id', 'firstName', 'lastName', 'specialization', 'phone', 'email']
      }
    ],
    order: [['createdAt', 'DESC']]
  });

  res.status(200).json({
    status: 'success',
    results: mappings.length,
    data: {
      patient: {
        id: patient.id,
        firstName: patient.firstName,
        lastName: patient.lastName,
        email: patient.email
      },
      mappings
    }
  });
});

const deleteMapping = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const mapping = await PatientDoctorMapping.findByPk(req.params.id, {
    include: [
      {
        model: Patient,
        as: 'patient',
        where: { createdById: req.user.id }
      }
    ]
  });

  if (!mapping) {
    return next(new AppError('Mapping not found or you do not have access to this mapping', 404));
  }

  await mapping.destroy();

  res.status(204).json({
    status: 'success',
    data: null
  });
});

module.exports = {
  createMapping,
  getAllMappings,
  getPatientMappings,
  deleteMapping
};