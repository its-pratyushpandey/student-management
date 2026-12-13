const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Student = require('./models/Student');

dotenv.config();

const sampleStudents = [
  {
    name: 'Aarav Sharma',
    rollNumber: 'CSE2024001',
    email: 'aarav.sharma@university.edu',
    department: 'Computer Science',
    year: '3rd Year',
  },
  {
    name: 'Priya Nair',
    rollNumber: 'ECE2024014',
    email: 'priya.nair@university.edu',
    department: 'Electronics & Communication',
    year: '2nd Year',
  },
  {
    name: 'Rohan Verma',
    rollNumber: 'MECH2024008',
    email: 'rohan.verma@university.edu',
    department: 'Mechanical Engineering',
    year: '4th Year',
  },
  {
    name: 'Ananya Reddy',
    rollNumber: 'IT2024022',
    email: 'ananya.reddy@university.edu',
    department: 'Information Technology',
    year: '1st Year',
  },
  {
    name: 'Vikram Patel',
    rollNumber: 'EEE2024019',
    email: 'vikram.patel@university.edu',
    department: 'Electrical Engineering',
    year: '3rd Year',
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Student.deleteMany();
    await Student.insertMany(sampleStudents);
    console.log('Sample student records inserted successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
