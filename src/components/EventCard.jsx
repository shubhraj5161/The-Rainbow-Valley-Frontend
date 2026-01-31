import React from "react";
import { Link } from "react-router-dom";


const EventCard = () => {
  return (
    <div className="w-full max-w-3xl bg-white border border-gray-500 rounded-3xl shadow-xl p-6 mt-6 mx-auto">

      {/* Event Title */}
      <h2 className="text-2xl font-bold mb-3">Diwali Celebration</h2>

      {/* Details */}
      <p className="text-lg">
        <span className="font-semibold">Date:</span> 2025-10-20
      </p>
      <p className="text-lg mt-1">
        <span className="font-semibold">Description:</span>  
        A grand festival celebration with lights, food, and cultural events.
      </p>

      {/* Buttons */}
      <div className="mt-6 flex gap-3">

        {/* Delete */}
        <button className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-500 transition">
          
          Delete
        </button>

        {/* Edit */}

        <Link to="/edit-event">
        <button className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-500 transition">
          
          Edit
        </button>
        </Link>
        

      </div>

    </div>
  );
};

export default EventCard;
