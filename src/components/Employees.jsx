import { Button } from "bootstrap";
import EmployeeCard from "./EmployeeCard.jsx";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Employees = () => {

  const[user, setUser] = useState([])

  useEffect(()=>{
    loadUser();
  },[])    
  
  const loadUser = async()=>{
    const result = await axios.get("http://localhost:8080/employees")
    setUser(result.data)
  }
  return (
    <main className="p-6 mt-16">
      <h2 className="text-2xl font-semibold mb-2">Employees</h2>
      <p className="text-gray-700">List of all employees will be displayed here.</p>
      <Link to="/addemployee">
      <button className=" bg-purple-600 text-white px-4 py-2 ml-[1200px] 
        fixed rounded-xl font-medium 
        hover:bg-purple-500 transition duration-300">
          Add New
        </button>
        </Link>
      <div className="mt-8 grid grid-cols-2 p-2 gap-4 ">
      {
        user.map((user,index)=>
          <EmployeeCard key={index} user={user}/>
        )
      }
      </div>
      
    </main>
  );
};

export default Employees;