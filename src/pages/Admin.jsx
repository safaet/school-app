import { useEffect, useState } from "react";
import API from "../api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  // Load all users
  useEffect(() => {
    API.get("admin/users/")
      .then((res) => setUsers(res.data))
      .catch(() => alert("Not authorized or server error"));
  }, []);

  const handleEdit = (user) => {
    setEditUser(user);
  };

  const handleSave = async () => {
    try {
      const res = await API.put(`admin/users/${editUser.id}/`, editUser);
      setUsers(users.map((u) => (u.id === editUser.id ? res.data : u)));
      setEditUser(null);
      alert("User updated successfully!");
    } catch {
      alert("Update failed!");
    }
  };

  const handleResetPassword = async (id) => {
    const newPass = prompt("Enter new password:");
    if (!newPass) return;
    try {
      await API.post(`admin/users/${id}/reset-password/`, {
        new_password: newPass,
      });
      alert("Password reset and email sent to user.");
    } catch (err) {
      alert(
        "Failed to reset password: " +
          (JSON.stringify(err.response?.data) || "Unknown error")
      );
    }
  };


  return (
    <div>
      <h2>Admin – Manage Users</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Actions</th>
            <th>Reset Password</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.first_name}</td>
              <td>{u.last_name}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
            </td>
            <td>
                <button onClick={() => handleResetPassword(u.id)}>Reset Password</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editUser && (
        <div style={{ marginTop: "20px" }}>
          <h3>Edit User {editUser.username}</h3>
          <input
            value={editUser.username}
            onChange={(e) =>
              setEditUser({ ...editUser, username: e.target.value })
            }
          />
          <br />
          <input
            value={editUser.email}
            onChange={(e) =>
              setEditUser({ ...editUser, email: e.target.value })
            }
          />
          <br />
          <input
            value={editUser.first_name}
            onChange={(e) =>
              setEditUser({ ...editUser, first_name: e.target.value })
            }
          />
          <br />
          <input
            value={editUser.last_name}
            onChange={(e) =>
              setEditUser({ ...editUser, last_name: e.target.value })
            }
          />
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditUser(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default Admin;
