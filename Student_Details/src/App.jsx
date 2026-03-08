import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students";
import { exportToExcel } from "./utils/exportExcel";

function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1500);
  }, []);

  const saveStudent = (student) => {

    if (editingStudent) {
      setStudents(
        students.map((s) =>
          s.id === student.id ? student : s
        )
      );
      setEditingStudent(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );
    if (confirmDelete) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const editStudent = (student) => {
    setEditingStudent(student);
  };

  if (loading) return <h2>Loading students...</h2>;

  return (
    <div style={{padding:"20px"}}>
      <h1>Students Table</h1>

      <StudentForm
        onSave={saveStudent}
        editingStudent={editingStudent}
      />

      <button onClick={() => exportToExcel(students)}>
        Download Excel
      </button>

      <StudentTable
        students={students}
        onEdit={editStudent}
        onDelete={deleteStudent}
      />
    </div>
  );
}

export default App;