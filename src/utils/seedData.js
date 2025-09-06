const { sequelize } = require('../config/database');
const { User, Doctor, Patient, PatientDoctorMapping } = require('../models');
require('dotenv').config();

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // Sync all models
    await sequelize.sync({ force: true });
    console.log('📋 Database models synchronized');

    // Create test users
    const users = await User.bulkCreate([
      {
        name: 'Dr. Admin',
        email: 'admin@healthcare.com',
        password: 'password123'
      },
      {
        name: 'Nurse Jane',
        email: 'jane@healthcare.com',
        password: 'password123'
      }
    ]);
    console.log('👤 Users created');

    // Create doctors
    const doctors = await Doctor.bulkCreate([
      {
        firstName: 'John',
        lastName: 'Smith',
        email: 'dr.john@hospital.com',
        phone: '1234567890',
        specialization: 'Cardiology',
        qualification: 'MD, Cardiology',
        experience: 10,
        consultationFee: 150.00,
        clinicAddress: '123 Medical Center, City',
        availableHours: '9 AM - 5 PM'
      },
      {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'dr.sarah@hospital.com',
        phone: '1234567891',
        specialization: 'Dermatology',
        qualification: 'MD, Dermatology',
        experience: 8,
        consultationFee: 120.00,
        clinicAddress: '456 Skin Care Clinic, City',
        availableHours: '10 AM - 6 PM'
      },
      {
        firstName: 'Michael',
        lastName: 'Brown',
        email: 'dr.michael@hospital.com',
        phone: '1234567892',
        specialization: 'Neurology',
        qualification: 'MD, Neurology',
        experience: 15,
        consultationFee: 200.00,
        clinicAddress: '789 Brain Center, City',
        availableHours: '8 AM - 4 PM'
      }
    ]);
    console.log('👨‍⚕️ Doctors created');

    // Create patients
    const patients = await Patient.bulkCreate([
      {
        firstName: 'Alice',
        lastName: 'Wilson',
        email: 'alice.wilson@email.com',
        phone: '9876543210',
        dateOfBirth: '1990-05-15',
        gender: 'female',
        address: '123 Patient Street, City',
        medicalHistory: 'No known allergies',
        bloodGroup: 'A+',
        emergencyContactName: 'Bob Wilson',
        emergencyContactPhone: '9876543211',
        createdById: users[0].id
      },
      {
        firstName: 'David',
        lastName: 'Lee',
        email: 'david.lee@email.com',
        phone: '9876543212',
        dateOfBirth: '1985-08-20',
        gender: 'male',
        address: '456 Patient Avenue, City',
        medicalHistory: 'Diabetes Type 2',
        bloodGroup: 'B+',
        emergencyContactName: 'Emma Lee',
        emergencyContactPhone: '9876543213',
        createdById: users[0].id
      },
      {
        firstName: 'Maria',
        lastName: 'Garcia',
        email: 'maria.garcia@email.com',
        phone: '9876543214',
        dateOfBirth: '1995-12-10',
        gender: 'female',
        address: '789 Health Road, City',
        medicalHistory: 'Asthma',
        bloodGroup: 'O-',
        emergencyContactName: 'Carlos Garcia',
        emergencyContactPhone: '9876543215',
        createdById: users[1].id
      }
    ]);
    console.log('🏥 Patients created');

    // Create patient-doctor mappings
    await PatientDoctorMapping.bulkCreate([
      {
        patientId: patients[0].id,
        doctorId: doctors[0].id,
        notes: 'Regular cardiology checkup'
      },
      {
        patientId: patients[1].id,
        doctorId: doctors[0].id,
        notes: 'Diabetes management'
      },
      {
        patientId: patients[1].id,
        doctorId: doctors[2].id,
        notes: 'Neurological consultation'
      },
      {
        patientId: patients[2].id,
        doctorId: doctors[1].id,
        notes: 'Skin condition treatment'
      }
    ]);
    console.log('🔗 Patient-Doctor mappings created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('Email: admin@healthcare.com');
    console.log('Password: password123');
    console.log('\nEmail: jane@healthcare.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;