import { useParams } from "react-router-dom";

function StudentDetails() {

  let { id } = useParams();

  let student = [
    { id: 1, name: "Rahul", },
    { id: 2, name: "Mama",  },
    { id: 3, name: "Baba",  }
  ];

  let data = student.find((item) => item.id === Number(id));

  if (!data) {
    return <h2>Student Not Found!</h2>;
  }

  return (
    <div style={{
      background: "#E7E7E7",
      padding: "40px",
      margin:"20px"
    }}>

      <h1>Student Details</h1>
      {selectedStudent ?(
        <>
      <h3>ID: {data.id}</h3>
      <h3>Name: {data.name}</h3>
      <h3>Course: {data.course}</h3>
      </>
      ):(
        <h3>Student Not Found!</h3>
      )}

      

    </div>
  );
}

export default StudentDetails;
