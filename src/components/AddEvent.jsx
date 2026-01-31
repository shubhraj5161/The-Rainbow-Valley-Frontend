import React from "react";
import { Link } from "react-router-dom";
const AddEventForm = () => {
  return (
    <div className="p-2 mt-14 flex justify-center items-center ">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-4 border">

        {/* Title */}
        <h2 className="text-3xl font-bold mb-4">Add New Event</h2>

        {/* Form */}
        <form className="space-y-6 max-h-[500px]">

          {/* Event Name */}
          <div>
            <label className="block text-lg font-semibold mb-1">Event Name</label>
            <input
              type="text"
              placeholder="Enter event name"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Event Date */}
          <div>
            <label className="block text-lg font-semibold mb-1">Event Date</label>
            <input
              type="date"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Event Description */}
          <div>
            <label className="block text-lg font-semibold mb-1">Description</label>
            <textarea
              rows="2"
              placeholder="Enter event details"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-indigo-500 transition"
          >
            Add Event
          </button>

           <Link to="/canceladdevent" className="min-w-full">
            <button className="px-5 py-2 min-w-full bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition">
              Cancel
            </button>
            </Link>

        </form>
      </div>
    </div>
  );
};

export default AddEventForm;
