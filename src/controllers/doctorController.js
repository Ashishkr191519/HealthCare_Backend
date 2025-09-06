const { validationResult } = require('express-validator');
const { Doctor } = require('../models');
const { AppError } = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

const createDoctor = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const doctor = await Doctor.create(req.body);

  res.status(201).json({
    status: 'success',
    data: {
      doctor
    }
  });
});

const getAllDoctors = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, specialization, isActive = true } = req.query;
  
  const whereCondition = { isActive };
  if (specialization) {
    whereCondition.specialization = specialization;
  }

  const offset = (page - 1) * limit;

  const doctors = await Doctor.findAndCountAll({
    where: whereCondition,
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['createdAt', 'DESC']]
  });

  res.status(200).json({
    status: 'success',
    results: doctors.count,
    pagination: {
      page: parseInt(page),
      pages: Math.ceil(doctors.count / limit),
      total: doctors.count
    },
    data: {
      doctors: doctors.rows
    }
  });
});

const getDoctor = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const doctor = await Doctor.findByPk(req.params.id);

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      doctor
    }
  });
});

const updateDoctor = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const doctor = await Doctor.findByPk(req.params.id);

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  await doctor.update(req.body);

  res.status(200).json({
    status: 'success',
    data: {
      doctor
    }
  });
});

const deleteDoctor = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(`Validation error: ${errors.array().map(err => err.msg).join(', ')}`, 400));
  }

  const doctor = await Doctor.findByPk(req.params.id);

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  await doctor.destroy();

  res.status(204).json({
    status: 'success',
    data: null
  });
});

module.exports = {
  createDoctor,
  getAllDoctors,
  getDoctor,
  updateDoctor,
  deleteDoctor
};