import React from "react";

export default function EmployeeCard(props) {
  return (
    <div className="employee-card">
      <h2>Employee Card</h2> 

      <p>Name: {props.name}</p>
      <p>Department: {props.dept}</p> <br />

    
      <button onClick={props.changeName}>
        Change Name
      </button>
<br /><br />
     
      <button onClick={props.changeDept}>
        Change Department
      </button>
    </div>
  );
}