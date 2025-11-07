// frontend/src/App.js

import { useEffect, useState } from "react";
import axios from "axios";
import './App.css'; // Impor file CSS baru

function App() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: "", email: "" });
    const [editId, setEditId] = useState(null);

    // Ambil data user dari backend
    const fetchUsers = () => {
        axios.get("http://localhost:5000/users").then((res) => setUsers(res.data));
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Simpan atau update user
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editId) {
            axios.put(`http://localhost:5000/users/${editId}`, form).then(() => {
                setForm({ name: "", email: "" });
                setEditId(null);
                fetchUsers();
            });
        } else {
            axios.post("http://localhost:5000/users", form).then(() => {
                setForm({ name: "", email: "" });
                fetchUsers();
            });
        }
    };

    // Edit user
    const handleEdit = (user) => {
        setForm({ name: user.name, email: user.email });
        setEditId(user.id);
    };

    // Hapus user
    const handleDelete = (id) => {
        // window.confirm adalah bawaan browser, tampilannya mungkin tidak "Apple-like"
        // Untuk tampilan custom, perlu komponen modal yang lebih kompleks.
        if (window.confirm("Yakin ingin menghapus user ini?")) {
            axios.delete(`http://localhost:5000/users/${id}`).then(() => fetchUsers());
        }
    };

    return (
        <div className="app-container">
            <h1>User Management</h1>

            <form onSubmit={handleSubmit} className="user-form">
                <input
                    className="form-input"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    className="form-input"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                />
                <button type="submit" className="btn btn-primary">
                    {editId ? "Update User" : "Add User"}
                </button>
                {editId && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                            setEditId(null);
                            setForm({ name: "", email: "" });
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <table className="user-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td className="action-buttons">
                                <button className="btn btn-edit" onClick={() => handleEdit(u)}>Edit</button>
                                <button className="btn btn-danger" onClick={() => handleDelete(u.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;
