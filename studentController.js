let students = require('../models/studentModel');


const getAllStudents = (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students
  });
};


const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found`
    });
  }

  res.status(200).json({ success: true, data: student });
};


const searchByDepartment = (req, res) => {
  const { department } = req.query;

  if (!department) {
    return res.status(400).json({
      success: false,
      message: "Please provide department query, e.g. ?department=Business"
    });
  }

  const filtered = students.filter(s =>
    s.department.toLowerCase() === department.toLowerCase()
  );

  res.status(200).json({
    success: true,
    count: filtered.length,
    data: filtered
  });
};

const createStudent = (req, res) => {
  const { name, email, age, department } = req.body;


  if (!name || !email || !age || !department) {
    return res.status(400).json({
      success: false,
      message: "All fields are required: name, email, age, department"
    });
  }


  const exists = students.find(s => s.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({
      success: false,
      message: "Email already exists"
    });
  }

  const newStudent = {
    id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
    name,
    email,
    age,
    department
  };

  students.push(newStudent);
  res.status(201).json({ success: true, data: newStudent });
};

// PUT update student
// PUT /api/students/:id
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found`
    });
  }

  const { name, email, age, department } = req.body;

  // Check duplicate email if email is being updated
  if (email && email.toLowerCase() !== student.email.toLowerCase()) {
    const exists = students.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
  }

  if (name) student.name = name;
  if (email) student.email = email;
  if (age) student.age = age;
  if (department) student.department = department;

  res.status(200).json({ success: true, data: student });
};

// DELETE student
// DELETE /api/students/:id
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found`
    });
  }

  const deleted = students.splice(index, 1);
  res.status(200).json({ success: true, message: "Student deleted successfully", data: deleted[0] });
};

module.exports = {
  getAllStudents,
  getStudentById,
  searchByDepartment,
  createStudent,
  updateStudent,
  deleteStudent
};