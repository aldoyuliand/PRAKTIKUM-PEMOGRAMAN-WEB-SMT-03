import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [newNIM, setNewNIM] = useState("");
  const [newName, setNewName] = useState("");
  const [editNIM, setEditNIM] = useState(""); // NIM yang sedang diedit
  const [editName, setEditName] = useState(""); // Nama yang sedang diedit
  const [editingId, setEditingId] = useState(null); // ID mahasiswa yang sedang diedit

  useEffect(() => {
    // Mengambil data mahasiswa dari API
    axios.get("http://localhost:5003/students")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
      });
  }, []);

  // Menambahkan mahasiswa baru
  const addItem = () => {
    if (!newNIM || !newName) {
      alert("Both NIM and Name are required!");
      return;
    }

    axios.post("http://localhost:5003/students", { nim: newNIM, name: newName })
      .then((response) => {
        setStudents([...students, response.data]);
        setNewNIM("");
        setNewName("");
      })
      .catch((error) => {
        console.error("Error adding student:", error);
      });
  };

  // Memulai proses edit
  const startEdit = (id, nim, name) => {
    setEditingId(id);
    setEditNIM(nim);
    setEditName(name);
  };

  // Menyimpan perubahan saat edit
  const saveEdit = () => {
    if (!editNIM || !editName) {
      alert("Both NIM and Name are required!");
      return;
    }

    axios.put(`http://localhost:5003/students/${editingId}`, { nim: editNIM, name: editName })
      .then((response) => {
        const updatedStudents = students.map((student) =>
          student.id === editingId ? { ...student, nim: editNIM, name: editName } : student
        );
        setStudents(updatedStudents);
        setEditingId(null);
        setEditNIM("");
        setEditName("");
      })
      .catch((error) => {
        console.error("Error updating student:", error);
      });
  };

  // Menghapus mahasiswa
  const deleteItem = (id) => {
    axios.delete(`http://localhost:5003/students/${id}`)
      .then(() => {
        setStudents(students.filter((student) => student.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting student:", error);
      });
  };

  return (
    <div>
      <h1>CRUD App with MySQL</h1>
      
      {/* Form untuk menambah mahasiswa baru, hanya ditampilkan jika tidak ada yang sedang diedit */}
      {!editingId && (
        <div>
          <h2>Add New Student</h2>
          <label>NIM</label>
          <input
            type="text"
            value={newNIM}
            onChange={(e) => setNewNIM(e.target.value)}
            placeholder="Enter NIM"
          />
          <br />
          <label>Name</label>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Enter Name"
          />
          <br />
          <button onClick={addItem}>Add Student</button>
        </div>
      )}

      {/* Form untuk mengedit mahasiswa */}
      {editingId && (
        <div>
          <h2>Edit Student</h2>
          <label>NIM</label>
          <input
            type="text"
            value={editNIM}
            onChange={(e) => setEditNIM(e.target.value)}
            placeholder="Enter NIM"
          />
          <br />
          <label>Name</label>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Enter Name"
          />
          <br />
          <button onClick={saveEdit}>Save Changes</button>
          <button onClick={() => setEditingId(null)}>Cancel</button>
        </div>
      )}

      {/* Tabel untuk menampilkan data mahasiswa */}
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>NIM</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td> {/* Nomor urut berdasarkan index array */}
              <td>{student.nim}</td>
              <td>{student.name}</td>
              <td>
                <button onClick={() => startEdit(student.id, student.nim, student.name)}>Edit</button>
                <button onClick={() => deleteItem(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;