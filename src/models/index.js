const { sequelize } = require("../config/database");
const User = require("./User");
const Patient = require("./Patient");
const Doctor = require("./Doctor");
const PatientDoctorMapping = require("./PatientDoctorMapping");

// Define associations
User.hasMany(Patient, {
  foreignKey: "createdById",
  as: "patients",
  onDelete: "CASCADE",
});

Patient.belongsTo(User, {
  foreignKey: "createdById",
  as: "creator",
});

Patient.belongsToMany(Doctor, {
  through: PatientDoctorMapping,
  foreignKey: "patientId",
  otherKey: "doctorId",
  as: "assignedDoctors",
});

Doctor.belongsToMany(Patient, {
  through: PatientDoctorMapping,
  foreignKey: "doctorId",
  otherKey: "patientId",
  as: "assignedPatients",
});

PatientDoctorMapping.belongsTo(Patient, {
  foreignKey: "patientId",
  as: "patient",
});

PatientDoctorMapping.belongsTo(Doctor, {
  foreignKey: "doctorId",
  as: "doctor",
});

module.exports = {
  User,
  sequelize,
  Patient,
  Doctor,
  PatientDoctorMapping,
};
