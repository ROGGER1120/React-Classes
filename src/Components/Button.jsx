import React, {useState, useEffect} from "react";

function Button(){
    //const [variable, function] =  useState(initial value);
    const [num,setNum] = useState(0);
    const increment = () => {
        if(num >= 10) return;
        setNum(num + 1);
    }
    const decrement = () => {
        if(num<=0) return;
        setNum(num - 1);
    }
    const handlethemechange = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }
    const [theme, setTheme] = useState("light");
    const themeStyle = {
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000000ff" : "#fff",
        padding: "10px",
        borderRadius: "5px",
        textAlign: "center",
        width: "300px"
    }
    const[autoincrement, setAutoIncrement] = useState(true);
      useEffect(() => {
        let timer;
        if(autoincrement) {
            timer = setInterval(()=> {
                setNum(prevNum = prevNum + 1);
            },5000);
        }

        console.log("Auto increment Started");

        return()=> {
            clearInterval(timer);
            console.log("Auto Increment stopped");
        }
      },[autoincrement]);
    return(
        <div>
      <p>Counter : {num}</p>
      {/* <button onClick={() => setNum(num + 1)}>Increment</button>
      <button onClick={()  => setNum(num -1)}>Decrement</button> */}
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={handlethemechange}>

      <div style={themeStyle}>
        <p>Current theme: {theme}</p>
      </div>
      </button>
    </div>
    )
}


export default Button;