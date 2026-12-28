import React, { useState } from "react";


function Registration() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    address: ""
  });

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {

      // Update User
      setUsers(
        users.map((user) =>
          user.id === editId
            ? { ...user, ...formData }
            : user
        )
      );

      setEditId(null);

    } else {

      // Add New User
      const newUser = {
        id: Date.now(),
        ...formData
      };

      setUsers([...users, newUser]);
    }

    // Clear Form
    setFormData({
      name: "",
      email: "",
      password: "",
      gender: "",
      address: ""
    });
    setShowPassword(false);
  };

  // Edit User
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      gender: user.gender,
      address: user.address
    });

    setEditId(user.id);
    setShowPassword(false);
  };

  // Delete User
  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));

    if (editId === id) {
      setEditId(null);

      setFormData({
        name: "",
        email: "",
        password: "",
        gender: "",
        address: ""
      });
      setShowPassword(false);
    }
  };

  return (
    <div className="main-container">

      <h1>User Registration Form</h1>

      {/* Registration Form */}

      <form className="register-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      
        <div className="password-box"> 
            
        <input
          type={showPassword ?"text" : "password"}
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button
        type="button"
        className="eye-btn"
        onClick={()=> setShowPassword(!showPassword)}
        aria-label={showPassword ? "Hide Password" : "showPassword" 
            
        }>
           <i class="bi bi-eye-slash"></i>
        </button>

        </div>
          

        <input
          type="text"
          name="gender"
          placeholder="Enter Gender"
          value={formData.gender}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId !== null ? "Update" : "Submit"}
        </button>

      </form>

      {/* Submitted Users */}

      <h2 className="submitted-title">
        Submitted Users
      </h2>

      <div className="users-container">

        {users.map((user) => (

          <div className="user-card" key={user.id}>

            <div className="button-group">

              <button
                className="edit-btn"
                onClick={() => handleEdit(user)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </button>

            </div>

            <h3>{user.name}</h3>

            <hr />

            <p>Email: {user.email}</p>
            <p>Password: *********</p>
            <p>Gender: {user.gender}</p>
            <p>Address: {user.address}</p>

          </div>

        ))}

      </div>
   

    </div>
  );
}

export default Registration;
