import React from "react";
import Home from './Home.jsx';
import { About } from "./About.jsx";
import Button from "./Components/Button.jsx";

function App() {

  const users = {
    name: "John Doe",
    age: 30,
  }

  const company ={
    name : "TCS",
    location : "Kochi",
  }
  return(
    <div>
      <h1>Hello World</h1>
      <h1>Welcome to this page</h1>
      <Home  user={users}/>
      <About comp={company}/>
      <Button />
      </div>
      
  )
}


export default App;