import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";



const EditFlat = () => {

  const navigate = useNavigate();
  const [user, setUser] = useState({
  roomNumber: "",
  name: "",
  contact: "",
  rent: "",
  dues: ""
});

const {id} = useParams();
useEffect( ()=> {


  const loadUser=async ()=>{
    const result = await axios.get(`http://localhost:8080/editflat/${id}`)
    setUser(result.data)
  }

  loadUser();
  
},[id])

 

  const {roomNumber, name, contact, rent, dues} = user;

  const inputChange = (e)=> {
    setUser({...user, [e.target.name]:e.target.value})
  }

  const onsubmit = async (e) => {
    e.preventDefault();
   await axios.put(`http://localhost:8080/updateFlat/${id}`, user)
   alert("Details Updated Successfully")
    navigate("/");
  }


  return (
    <div className="max-w-lg mx-auto mt-18 bg-white p-4 rounded-3xl shadow-xl border ">
      <h2 className="text-3xl font-semibold mb-6 text-center">Edit Details</h2>

      <form className="space-y-3" onSubmit={e=>onsubmit(e)}>

        {/* Room Number */}
        <div>
          <label className="block font-medium mb-1">Room Number</label>
          <input
            type="text"
            value={roomNumber}
            name="roomNumber"
            readOnly
            onChange={e=>inputChange(e)}
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Owner */}
        <div>
          <label className="block font-medium mb-1">Owner</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={e=>inputChange(e)}
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Contact */}
        <div>
          <label className="block font-medium mb-1">Contact</label>
          <input
            type="text"
            name="contact"
          value={contact}
          onChange={e=>inputChange(e)}
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block font-medium mb-1">Rent</label>
          <input
            type="number"
            name="rent"
            value={rent}
              onChange={e=>{inputChange(e)}}
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Dues Amount */}
        <div>
          <label className="block font-medium mb-1">Dues Amount</label>
          <input
            type="number"
            name="dues"
            value={dues}
            onChange={e=>inputChange(e)}
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Buttons */}
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-xl font-medium hover:bg-purple-500
           transition duration-300"
        >
          Done
        </button>

        

      </form>
    </div>
  );
};

export default EditFlat
