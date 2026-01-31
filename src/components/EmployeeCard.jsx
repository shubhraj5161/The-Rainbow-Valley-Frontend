import { Link } from "react-router-dom";


const EmployeeCard = ({user,index}) => {

 
  return (
    <div  className="border border-gray-500 max-w-[500px] m-3 p-4 rounded-4xl 
    shadow-lg bg-white flex justify-between ">
        <div className="border border-gray-300 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
        <p className="text-gray-500 mb-2">{user.id}</p>
        <h3 className="text-xl font-semibold mb-2">{user.name}</h3>
        <p className="text-gray-700">Position: {user.position}</p>
        <p className="text-gray-700">Contact: {user.contact} </p>
        <p className="text-gray-700">Salary: Rs {user.salary}</p>
         <p className="text-gray-700">leaves: {user.leaves}</p>
        </div>

         <div className="flex flex-col justify-evenly ">
        <button className="bg-red-600 text-white px-3 py-1 text-start rounded-lg  hover:scale-105 transition duration-300">
          ✖Delete
        </button>
        <Link to={`/editemployee/${user.id}`} className="block min-w-[80px]">
        <button className="bg-blue-700 text-white px-2 py-1 text-start rounded-lg min-w-full hover:scale-105 transition duration-300">
        ✏️ Edit
        </button>
        </Link>
      </div>
    </div>
  );
}

export default EmployeeCard;