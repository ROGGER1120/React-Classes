import React from "react";
import { useState,useEffect } from "react";

function APIFetch(){
    const [posts, setPosts] = useState([]);
      useEffect(()=> {
        const getdata = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/posts');
                const data = await res.json();
                console.log(data)
                setPosts(data);
                
            } catch (error) {
                console.error("Error To Fetching:", error);
            }
        }
        getdata();
    },[]);

    return (
        <div>
            <h2>Posts</h2>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default APIFetch;