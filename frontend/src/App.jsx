import { useState } from "react";
import "./App.css";

const EMPTY_FORM = {
  name: "",
  position: "",
  department: "",
  email: "",
  phone: "",
  status: "Active",
};

const INITIAL_STAFF = [
  { id: 1, name: "John Doe", position: "Manager", department: "Operations", email: "john@example.com", phone: "0712345678", status: "Active" },
  { id: 2, name: "Jane Smith", position: "Accountant", department: "Finance", email: "jane@example.com", phone: "0723456789", status: "Active" },
  { id: 3, name: "Peter Mwangi", position: "Clerk", department: "Records", email: "peter@example.com", phone: "0734567890", status: "Inactive" },
];

export default function App() {
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Please enter the staff name.");
      return;
    }

    if (editingId !== null) {
      setStaff(staff.map((s) => (s.id === editingId ? { ...form, id: editingId } : s)));
      setEditingId(null);
    } else {
      setStaff([...staff, { ...form, id: Date.now() }]);
    }
    setForm(EMPTY_FORM);
  };

  const handleEdit = (member) => {
    setForm({
      name: member.name,
      position: member.position,
      department: member.department,
      email: member.email,
      phone: member.phone,
      status: member.status,
    });
    setEditingId(member.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this staff record?")) {
      setStaff(staff.filter((s) => s.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const filteredStaff = staff.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.position.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Staff Records System</h1>
        <p>Simple CRUD interface (frontend only)</p>
      </header>

      <main className="app-main">
        {/* FORM CARD */}
        <section className="card">
          <h2>{editingId !== null ? "Edit Staff Record" : "Add New Staff"}</h2>
          <form className="staff-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              value={form.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="position"
              placeholder="Position"
              value={form.position}
              onChange={handleChange}
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="form-actions">
              <button type="submit" className="btn primary">
                {editingId !== null ? "Update" : "Add Staff"}
              </button>
              {editingId !== null && (
                <button type="button" className="btn secondary" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* TABLE CARD */}
        <section className="card">
          <div className="table-header">
            <h2>Staff List ({filteredStaff.length})</h2>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, position or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filteredStaff.length === 0 ? (
            <p className="empty-state">No staff records found.</p>
          ) : (
            <div className="table-wrapper">
              <table className="staff-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStaff.map((member, index) => (
                    <tr key={member.id}>
                      <td>{index + 1}</td>
                      <td>{member.name}</td>
                      <td>{member.position}</td>
                      <td>{member.department}</td>
                      <td>{member.email}</td>
                      <td>{member.phone}</td>
                      <td>
                        <span className={`status ${member.status.toLowerCase()}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="actions">
                        <button className="btn small edit" onClick={() => handleEdit(member)}>
                          Edit
                        </button>
                        <button className="btn small delete" onClick={() => handleDelete(member.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}