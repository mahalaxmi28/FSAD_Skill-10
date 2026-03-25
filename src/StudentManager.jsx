import { useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: "S001", name: "Ravi Kumar",    course: "B.Tech CSE"   },
  { id: "S002", name: "Priya Nair",    course: "MBA"           },
  { id: "S003", name: "Ananya Reddy",  course: "B.Com"         },
  { id: "S004", name: "Kiran Babu",    course: "B.Sc Physics"  },
  { id: "S005", name: "Sneha Patel",   course: "B.Tech ECE"    },
];

const emptyForm = { id: "", name: "", course: "" };

function StudentManager() {
  const [students, setStudents]       = useState(initialStudents);
  const [newStudent, setNewStudent]   = useState(emptyForm);
  const [error, setError]             = useState("");

  // ── onChange: update only the changed field inside the object ──
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  // ── Add student ──
  const handleAdd = () => {
    const { id, name, course } = newStudent;

    if (!id.trim() || !name.trim() || !course.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (students.find((s) => s.id === id.trim())) {
      setError(`Student ID "${id}" already exists.`);
      return;
    }

    setStudents((prev) => [...prev, { id: id.trim(), name: name.trim(), course: course.trim() }]);
    setNewStudent(emptyForm);   // clear inputs
    setError("");
  };

  // ── Delete student ──
  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="sm-container">
      <h2 className="sm-title">Student Manager</h2>

      {/* ── Form ── */}
      <div className="sm-form-card">
        <h3 className="sm-form-heading">Add New Student</h3>
        <div className="sm-form-row">
          <div className="sm-field">
            <label>Student ID</label>
            <input
              type="text"
              name="id"
              placeholder="e.g. S006"
              value={newStudent.id}
              onChange={handleChange}
            />
          </div>
          <div className="sm-field">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Arjun Sharma"
              value={newStudent.name}
              onChange={handleChange}
            />
          </div>
          <div className="sm-field">
            <label>Course</label>
            <input
              type="text"
              name="course"
              placeholder="e.g. B.Tech CSE"
              value={newStudent.course}
              onChange={handleChange}
            />
          </div>
          <button className="sm-btn-add" onClick={handleAdd}>
            + Add Student
          </button>
        </div>
        {error && <p className="sm-error">{error}</p>}
      </div>

      {/* ── Table / Empty state ── */}
      {students.length === 0 ? (
        <p className="sm-empty">No students available</p>
      ) : (
        <div className="sm-table-wrapper">
          <table className="sm-table">
            <thead>
              <tr>
                <th>#</th>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td><code>{student.id}</code></td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    <button
                      className="sm-btn-delete"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentManager;
