
import { useState } from "react";

function Forms() {
  const [formData, setFormData] = useState({
    name: "",
    passwd: "",
    email: ""
  });

  // Handle Input Change
  const handleChange = (e) => {
    const fieldName = e.target.name;
    const newValue = e.target.value;

    setFormData((currentData) => {
      return {
        ...currentData,
        [fieldName]: newValue
      };
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    alert("Registration Successful!");
  };

  return (
    <>
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <br /><br />

        <label htmlFor="passwd">Password:</label>
        <input
          id="passwd"
          type="password"
          name="passwd"
          value={formData.passwd}
          onChange={handleChange}
          placeholder="Enter password"
          required
        />

        <br /><br />

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />

        <br /><br />

        <button type="submit">Submit</button>

      </form>

      <hr />

      <h2>Registration Details</h2>

      <h3>My name is: {formData.name}</h3>
      <h3>My password is: {formData.passwd}</h3>
      <h3>My email is: {formData.email}</h3>
    </>
  );
}

export default Forms;
