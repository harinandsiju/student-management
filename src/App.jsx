import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const openAddModal = () => {
    setName("");
    setAge("");
    setEditingId(null);
    setShowModal(true);
  };

  const saveStudent = () => {
    if (!name || !age) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      const updated = students.map((student) =>
        student.id === editingId
          ? { ...student, name, age }
          : student
      );

      setStudents(updated);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        age,
      };

      setStudents([...students, newStudent]);
    }

    setShowModal(false);
    setName("");
    setAge("");
    setEditingId(null);
  };

  const editStudent = (student) => {
    setName(student.name);
    setAge(student.age);
    setEditingId(student.id);
    setShowModal(true);
  };

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Delete this student?"
    );

    if (!confirmDelete) return;

    setStudents(
      students.filter((student) => student.id !== id)
    );
  };

  const filteredStudents = students.filter((student) =>
    student.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <header className="header">
        <h1>🎓 Student Management</h1>

        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </header>

      <div className="stats-card">
        <h2>Total Students</h2>
        <p>{students.length}</p>
      </div>

      <div className="action-bar">
        <button
          className="add-btn"
          onClick={openAddModal}
        >
          ➕ Add Student
        </button>
      </div>

      <div className="student-grid">
        {filteredStudents.length === 0 ? (
          <div className="empty">
            No students found
          </div>
        ) : (
          filteredStudents.map((student) => (
            <div
              className="student-card"
              key={student.id}
            >
              <h3>👤 {student.name}</h3>

              <p>Age: {student.age}</p>

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() =>
                    editStudent(student)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteStudent(student.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>
              {editingId
                ? "Edit Student"
                : "Add Student"}
            </h2>

            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Student Age"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
            />

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() =>
                  setShowModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="save-btn"
                onClick={saveStudent}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;