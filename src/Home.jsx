import React, { useEffect } from "react";
import { Link , useNavigate, useParams } from "react-router-dom";


function Home() {
  // const {name , age} = props.user
  const users = [
    { id: 1, name: 'Alice',age: 25 },
    { id: 2, name: 'Bob' ,age: 30}, 
    {id : 3, name: 'Charlie',age: 35}
  ]
  const {id} = useParams();
  const User = users.find(u => u.id === parseInt(id));
  const navigate = useNavigate();
  const handlenavigate = () => {
    navigate('/about');
  }

  return (
    <div>
      <Link onClick="/">Go to Home page</Link>
      <h1>Welcome to the Home Page</h1>
      <p>This is the home page of our application.</p>
      {/* <p>User Name : {name}</p>
      <p>User age : {age}</p> */}
       {id && users ? (
        <div>
          <h2>User Details</h2>
          <p>ID: {User.id}</p>
          <p>Name: {User.name}</p>
          <p>Age: {User.age}</p>
        </div>) : (<p>No user found with ID {id}</p>
       )}
      <button onClick={handlenavigate}>Go to About Page</button>
    </div>
  );
}

// export function AHome(){
//     return (
//         <div>
//         <h1>Welcome to the AHome Page</h1>
//         <p>This is the AHome page of our application.</p>
//         </div>
//     );
// }

export default Home;