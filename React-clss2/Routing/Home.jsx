import DynamicRouting from "./DynamicRouting";  
import StudentDetails from "./StudentDetails";
function Home() {
  return (
    <div>
        <span>Home</span>
      <h1>Welcome to Home Page</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur vitae perferendis officia, incidunt eaque repudiandae fugit cumque maxime perspiciatis impedit fuga saepe minima hic laudantium optio quaerat consectetur natus porro?.</p>

      <button type="button">{"Get Started ->"}</button>

      <br />
      <br />
      <br />
      <br />

      <DynamicRouting />

      <BrowerRouter>
      <Routes>
        <Route path ="/student.id" element ={<StudentDetails />}>
        </Route>
      </Routes>
      </BrowerRouter>



    </div>
  );
}

export default Home;
