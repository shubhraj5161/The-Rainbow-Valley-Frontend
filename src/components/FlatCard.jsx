import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
const FlatCard = ({user, onDelete}) => {

  

  const ondelete = async () => {
    if(window.confirm("Are you sure you want to delete this flat?"))
   await axios.delete(`http://localhost:8080/deleteFlat/${user.roomNumber}`)
   onDelete(user.roomNumber)
  }
  return (
    <div className="border border-gray-500 max-w-[500px] m-3 p-4 rounded-4xl 
    shadow-lg bg-white flex justify-between ">
      <div className="font-medium text-lg flex flex-col border border-gray-300
       p-3 shadow-lg justify-evenly font-['Poppins',sans-serif] text-wrap">
        <p><span className="text-indigo-700 font-medium">Room Number:</span> {user.roomNumber} </p>
        <p><span className="text-indigo-700 font-medium">Owner:</span> {user.name}</p>
        <p><span className="text-indigo-700 font-medium">Phone:</span> {user.contact}</p>
        <p><span className="text-indigo-700 font-medium">Rent:</span> Rs{user.rent}</p>
        <p><span className="text-indigo-700 font-medium">Dues:</span> <span>Rs{user.dues}</span></p>
      </div>

      <div className="flex flex-col justify-evenly ">

        <button className="bg-red-600 text-white px-3 py-1 text-start rounded-lg 
         hover:scale-105 transition duration-300" onClick={ondelete}>
          ✖Delete
        </button>
        <Link to={`/editflat/${user.roomNumber}`} className="block min-w-[80px]">
        <button className="bg-blue-700 text-white px-2 py-1 min-w-full text-start rounded-lg 
         hover:scale-105 transition duration-300">
        ✏️ Edit
        </button>
        </Link>
      </div>
    </div>
  );
};

export default FlatCard;
