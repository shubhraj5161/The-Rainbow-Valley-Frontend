import axios from "axios";
import React, { useState } from "react";

const AddFlat = () => {

  const[user, setUser] = useState({
    roomNumber: "",
    name: "",
    contact: "",
    rent: "",
    dues: ""
  });

  const {roomNumber, name, contact, rent, dues} = user;

  const inputChange = (e)=> {
    setUser({...user, [e.target.name]:e.target.value})
  }

  const onsubmit = async (e) => {
    e.preventDefault();
   await axios.post("http://localhost:8080/addflat", user)
   window.alert("Flat Added Successfully")
   
  }

  return (
    <div className="max-w-lg mx-auto mt-18 bg-white p-4 rounded-3xl shadow-xl border ">
      <h2 className="text-3xl font-semibold mb-6 text-center">Add New Flat</h2>

      <form className="space-y-3" onSubmit={e=>onsubmit(e)}>

        {/* Room Number */}
        <div>
          <label className="block font-medium mb-1">Room Number</label>
          <input
            name="roomNumber"
            type="number"
            placeholder="101"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={roomNumber}
            onChange={e=>inputChange(e)}
          />
        </div>

        {/* Owner */}
        <div>
          <label className="block font-medium mb-1">Owner Name</label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={name}
            onChange={e=>inputChange(e)}
          />
        </div>

        {/* Contact */}
        <div>
          <label className="block font-medium mb-1">Contact Number</label>
          <input
            type="text"
            name="contact"
            placeholder="123-456-7890"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={contact}
          onChange={e=>inputChange(e)}
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block font-medium mb-1">Rent (per month)</label>
          <input
            type="number"
            name="rent"
            placeholder="1200"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={rent}
            onChange={e=>inputChange(e)}
          />
        </div>

        {/* Dues Amount */}
        <div>
          <label className="block font-medium mb-1">Dues Amount</label>
          <input
            type="number"
            name="dues"
            placeholder="300"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={dues}
            onChange={e=>inputChange(e)}
          />
        </div>

        {/* Buttons */}
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-xl font-medium
           hover:bg-purple-500 transition duration-300"
        >
          Add Flat
        </button>
        
      </form>
    </div>
  );
};

export default AddFlat;
