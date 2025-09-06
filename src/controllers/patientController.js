const { validationResult } = require("express-validator");
const { Patient, User } = require("../models");
const { AppError } = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const createPatient = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(
      new AppError(
        `Validation error: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        400
      )
    );
  }

  const patientData = {
    ...req.body,
    createdById: req.user.id,
  };

  const patient = await Patient.create(patientData);

  res.status(201).json({
    status: "success",
    data: {
      patient,
    },
  });
});

const getAllPatients = catchAsync(async (req, res, next) => {
  const patients = await Patient.findAll({
    where: { createdById: req.user.id },
    include: [
      {
        model: User,
        as: "creator",
        attributes: ["id", "name", "email"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });

  res.status(200).json({
    status: "success",
    results: patients.length,
    data: {
      patients,
    },
  });
});

const getPatient = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(
      new AppError(
        `Validation error: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        400
      )
    );
  }

  const patient = await Patient.findOne({
    where: {
      id: req.params.id,
      createdById: req.user.id,
    },
    include: [
      {
        model: User,
        as: "creator",
        attributes: ["id", "name", "email"],
      },
    ],
  });

  if (!patient) {
    return next(new AppError("Patient not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      patient,
    },
  });
});

const updatePatient = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(
      new AppError(
        `Validation error: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        400
      )
    );
  }

  const patient = await Patient.findOne({
    where: {
      id: req.params.id,
      createdById: req.user.id,
    },
  });

  if (!patient) {
    return next(new AppError("Patient not found", 404));
  }

  await patient.update(req.body);

  res.status(200).json({
    status: "success",
    data: {
      patient,
    },
  });
});

const deletePatient = catchAsync(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(
      new AppError(
        `Validation error: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        400
      )
    );
  }

  const patient = await Patient.findOne({
    where: {
      id: req.params.id,
      createdById: req.user.id,
    },
  });

  if (!patient) {
    return next(new AppError("Patient not found", 404));
  }

  await patient.destroy();

  res.status(204).json({
    status: "success",
    data: null,
  });
});

module.exports = {
  createPatient,
  getAllPatients,
  getPatient,
  updatePatient,
  deletePatient,
};
