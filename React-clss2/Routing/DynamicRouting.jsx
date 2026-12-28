
import { Link } from "react-router-dom";

function DynamicRouting() {

  let student = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Mama" },
    { id: 3, name: "Baba" }
  ];

  return (
    <div style={{
      background: "#E7E7E7",
      padding: "40px"
    }}>

      <h1>Student List</h1>

      {
        student.map((student) => (
          <div key={student.id} style={{
            background: "white",
            padding: "15px",
            margin: "15px 0",
            borderRadius: "10px"
          }}>

            <h3>{student.name}</h3>

            <Link to={`/student/${student.id}`}>
              View Details
            </Link>

          </div>
        ))
      }

    </div>
  );
}

export default DynamicRouting;
