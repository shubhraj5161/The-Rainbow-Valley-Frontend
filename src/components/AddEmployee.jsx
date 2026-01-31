import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

const AddEmployee = () => {

  const[user, setUser] = useState({
    id:"",
    name:"",
    position:"",
    contactNumber:"",
    salary:"",
    leaves:""

  });

  const {id,name, position, contactNumber, salary,leaves} = user;

  function onInputChange(e){
    setUser({...user, [e.target.name]:e.target.value})
  }

  function onSubmit(e){
    e.preventDefault();
    axios.post("http://localhost:8080/addemployee", user);
  }

  return (
    <div className="max-w-lg mx-auto mt-24 bg-white p-4 rounded-3xl shadow-xl border ">
      <h2 className="text-3xl font-semibold mb-6 text-center">Add New Employee</h2>

      <form className="" onSubmit={e=>onSubmit(e)}>

        <div>
          <label className="block font-medium mb-1">Employee ID</label>
          <input
            type="number"
            name="id"
            placeholder="E101"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={id}
            onChange={e=>onInputChange(e)}
          />
        </div>

       
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            placeholder="101"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={name}
            onChange={e=>onInputChange(e)}
          />
        </div>

       
        <div>
          <label className="block font-medium mb-1">Position</label>
          <input
            type="text"
            name="position"
            placeholder="John Doe"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={position}
            onChange={e=>onInputChange(e)}
          />
        </div>

        
        <div>
          <label className="block font-medium mb-1">Contact Number</label>
          <input
            type="text"
            name="contactNumber"
            placeholder="123-456-7890"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={contactNumber}
            onChange={e=>onInputChange(e)}
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block font-medium mb-2">Salary </label>
          <input
            type="number"
            name="salary"
            placeholder="1200"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={salary}
            onChange={e=>onInputChange(e)}
      
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Leaves</label>
          <input
            type="number"
            name="leaves"
            placeholder="0"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={leaves}
            onChange={e=>onInputChange(e)}
          />
        </div>

    
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-xl mt-12 mb-0 font-medium
           hover:bg-purple-500 transition duration-300"
          
        >
          Add Employee
        </button>
         <Link to="/canceladdemployee" className="block min-w-full mt-0">
          <button className="px-5 py-2 bg-gray-400 text-white rounded-lg
           hover:bg-gray-500 mt-0 transition min-w-full">
              Cancel
            </button>
        </Link>

      </form>
    </div>
  );
};

export default AddEmployee;
