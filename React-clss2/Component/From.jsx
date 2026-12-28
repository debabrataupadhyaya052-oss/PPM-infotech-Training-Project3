import {useState} from "react";


function Forms(){

  const[fromData, setFormData] = useState({
    name:"",
    passwd:"",
    email:""

  });
  const handleChange=(e)=>{
    let fieldName=e.target.name;
    let newValue=e.target.value;

 setFormData((currentData) => {
      return {
        ...currentData,
        [fieldName]: newValue
      };
    });
  };
    const handleSumbit=(e)=>{
        e.preventDefault();
        console.log(fromData.name);
    }


    return (
        <>
        <h1> Registration From </h1>
        <from onSumbit={handleSumbit} />
        <label htmlfor="name">Name:</label>
        <input
        id="name"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange} 
        placeholder="Enter your name"
        />
        <br> </br>

        <label htmlFor="passwd">Password:</label>
        <input
          id="passwd"
          type="password"
          name="passwd"
          value={formData.passwd}
          onChange={handleChange}
          placeholder="Enter password"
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
        />

        <br /><br />


        <button type="submit">Sumbit</button>
        <h3>my name is :{formData.name}</h3>
        <h3>my paswwerd is :{formData.passwd}</h3>
        <h3>my name is :{formData.email}</h3>
        </>
    )
}

export default Forms;