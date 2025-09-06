const { body, param } = require('express-validator');

const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const patientValidation = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('phone')
    .matches(/^[\+]?[1-9][\d]{9,14}$/)
    .withMessage('Please provide a valid phone number'),
  body('dateOfBirth')
    .isDate()
    .withMessage('Please provide a valid date of birth'),
  body('gender')
    .isIn(['male', 'female', 'other'])
    .withMessage('Gender must be male, female, or other'),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required'),
  body('emergencyContactName')
    .trim()
    .notEmpty()
    .withMessage('Emergency contact name is required'),
  body('emergencyContactPhone')
    .matches(/^[\+]?[1-9][\d]{9,14}$/)
    .withMessage('Please provide a valid emergency contact phone number')
];

const doctorValidation = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('phone')
    .matches(/^[\+]?[1-9][\d]{9,14}$/)
    .withMessage('Please provide a valid phone number'),
  body('specialization')
    .trim()
    .notEmpty()
    .withMessage('Specialization is required'),
  body('qualification')
    .trim()
    .notEmpty()
    .withMessage('Qualification is required'),
  body('experience')
    .isInt({ min: 0, max: 50 })
    .withMessage('Experience must be between 0 and 50 years'),
  body('consultationFee')
    .isFloat({ min: 0 })
    .withMessage('Consultation fee must be a positive number'),
  body('clinicAddress')
    .trim()
    .notEmpty()
    .withMessage('Clinic address is required'),
  body('availableHours')
    .trim()
    .notEmpty()
    .withMessage('Available hours is required')
];

const mappingValidation = [
  body('patientId')
    .isUUID()
    .withMessage('Please provide a valid patient ID'),
  body('doctorId')
    .isUUID()
    .withMessage('Please provide a valid doctor ID')
];

const uuidValidation = [
  param('id')
    .isUUID()
    .withMessage('Please provide a valid ID')
];

module.exports = {
  registerValidation,
  loginValidation,
  patientValidation,
  doctorValidation,
  mappingValidation,
  uuidValidation
};