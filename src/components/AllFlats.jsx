import FlatCard from "./FlatCard";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllFlats = () => {

  const [user, setUser] = useState([]);

  const handleDelete = (roomNumber) => {
    setUser(prev =>
      prev.filter(user => user.roomNumber !== roomNumber)
    );
  };

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const result = await axios.get("http://localhost:8080/");
    setUser(result.data);
  };

  return (
    <main className="p-2 mt-2 ml-4">

     
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">All Flats</h2>
          <p className="text-gray-700">
            List of all flats will be displayed here.
          </p>
        </div>

        <Link to="/flats/addflat">
          <button
            className="bg-indigo-800 text-white px-4 py-1 rounded-2xl 
            shadow-lg hover:bg-indigo-700 transition duration-300"
          >
            + Add Flat
          </button>
        </Link>
      </div>


      <div className="grid grid-cols-2 p-2 mt-3">
        {user.map((user) => (
          <FlatCard
            key={user.roomNumber}
            user={user}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </main>
  );
};

export default AllFlats;
