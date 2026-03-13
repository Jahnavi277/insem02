import React from 'react'
import './App.css'
import { useState } from 'react'
import EmployeeCard from "./EmployeeCard.jsx";
import AvailabilityPanel from './AvailabilityPanel.jsx';


export default function () {
const[name,setName] = useState("Jahnavi");
const[dept,SetDept] = useState("IT");
const[status,SetStatus] = useState("Available");
function changeName(){
  setName("Teja");
}
function changeDept(){
  SetDept("Electronics");
}
function changeStatus(){
  SetStatus("Not Available");
}

  return (
    <div>
      <h1>Employee Information</h1> <br />
      <EmployeeCard name={name} dept={dept} changeName={changeName} changeDept={changeDept} />
      <AvailabilityPanel  status={status} changeStatus={changeStatus} />
    </div>
  )
}
