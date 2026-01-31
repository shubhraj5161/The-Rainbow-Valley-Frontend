import FlatCard from "./FlatCard.jsx";
import axios from "axios";
import { useEffect, useState } from "react";

const Dues = () => {

  const handleDelete = (roomNumber) => {
    setUser(prev =>
      prev.filter(user => user.roomNumber !== roomNumber)
    );
  }

  const [user, setUser] = useState([]);

  useEffect(() => {
    loadUser();
  },[])

  const loadUser = async () => {
    const result = await axios.get("http://localhost:8080/duesflats");
    setUser(result.data)
  }


  return (   <main className="p-2 mt-2 ml-4">
      <h2 className="text-2xl font-semibold mb-2">Dues Flats</h2>
      <p className="text-gray-700">List of flats with dues will be displayed here.</p>

      <div className="grid grid-cols-2 p-2 mt-3">
          {user.map(user => (
        <FlatCard key={user.roomNumber} user={user} onDelete={handleDelete}/>
      ))}


      </div>
            
        
      
    </main>
    );
}
export default Dues;