import React, { useEffect } from "react";


function Home(props) {
  const {name , age} = props.user
  // useEffect(() => {
  //   console.log("component mounted");
  // }, [num]);
      useEffect(()=> {
        const getdata = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
                const data = await res.json();
                console.log(data)
                
            } catch (error) {
                console.error("Error To Fetching:", error);
            }
        }
        getdata();
    },[]);
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the home page of our application.</p>
      <p>User Name : {name}</p>
      <p>User age : {age}</p>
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