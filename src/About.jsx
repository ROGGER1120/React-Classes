import React from "react";

export function About({comp}) {
  return (
    <div>
      <h1>About Us</h1>
      <p>This is the about page of our application.</p>
      <p>Company : {comp.name}</p>
      <p>Location : {comp.location}</p>
      </div>
  );
}