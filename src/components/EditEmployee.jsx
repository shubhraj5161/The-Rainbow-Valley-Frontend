import React from "react";
import { Link } from "react-router-dom";

const EditEmployee = () => {
  return (
    <div className="max-w-lg mx-auto mt-32 bg-white p-4 rounded-3xl shadow-xl border ">
      <h2 className="text-3xl font-semibold mb-6 text-center">Edit Employee Details</h2>

      <form className="space-y-3">

        {/* Room Number */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            placeholder="101"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Owner */}
        <div>
          <label className="block font-medium mb-1">Department</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Contact */}
        <div>
          <label className="block font-medium mb-1">Contact Number</label>
          <input
            type="text"
            placeholder="123-456-7890"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block font-medium mb-1">Salary </label>
          <input
            type="number"
            placeholder="1200"
            className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Dues Amount */}
       

        {/* Buttons */}
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-xl 
          font-medium hover:bg-purple-500 transition duration-300"
        >
          Save Changes
        </button>
         <Link to="/cancelemployee" className="min-w-full">
            <button className="px-5 py-2 bg-gray-400 text-white rounded-lg
             hover:bg-gray-500 transition min-w-full">
                Cancel
            </button>
        </Link>

      </form>
    </div>
  );
};

export default EditEmployee;
