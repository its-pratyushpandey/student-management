const Student = require('../models/Student');

// @desc    Fetch all students (with optional search filter)
// @route   GET /api/students
const getStudents = async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query = {
        $or: [
          { name: regex },
          { rollNumber: regex },
          { email: regex },
          { department: regex },
          { year: regex },
        ],
      };
    }

    const students = await Student.find(query).sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new student
// @route   POST /api/students
const createStudent = async (req, res, next) => {
  try {
    const { name, rollNumber, email, department, year } = req.body;

    if (!name || !rollNumber || !email || !department || !year) {
      res.status(400);
      throw new Error('All fields (Name, Roll Number, Email, Department, Year) are required');
    }

    const normalizedRoll = rollNumber.trim().toUpperCase();
    const existingStudent = await Student.findOne({ rollNumber: normalizedRoll });

    if (existingStudent) {
      res.status(400);
      throw new Error(`Roll Number "${normalizedRoll}" already exists`);
    }

    const student = await Student.create({
      name: name.trim(),
      rollNumber: normalizedRoll,
      email: email.trim().toLowerCase(),
      department: department.trim(),
      year,
    });

    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

// @desc    Update student details
// @route   PUT /api/students/:id
const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, rollNumber, email, department, year } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      res.status(404);
      throw new Error('Student record not found');
    }

    if (!name || !rollNumber || !email || !department || !year) {
      res.status(400);
      throw new Error('All fields (Name, Roll Number, Email, Department, Year) are required');
    }

    const normalizedRoll = rollNumber.trim().toUpperCase();
    const duplicateRoll = await Student.findOne({
      rollNumber: normalizedRoll,
      _id: { $ne: id },
    });

    if (duplicateRoll) {
      res.status(400);
      throw new Error(`Roll Number "${normalizedRoll}" is already assigned to another student`);
    }

    student.name = name.trim();
    student.rollNumber = normalizedRoll;
    student.email = email.trim().toLowerCase();
    student.department = department.trim();
    student.year = year;

    const updatedStudent = await student.save();
    res.status(200).json(updatedStudent);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);

    if (!student) {
      res.status(404);
      throw new Error('Student record not found');
    }

    await student.deleteOne();
    res.status(200).json({ message: 'Student deleted successfully', id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
};
