import { Link } from "react-router-dom";

export default function EditEventForm() {
  return (
    <div className="flex justify-center items-center py-10 mt-14">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 border">

        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Edit Event
        </h2>

        <form className="space-y-2">

          {/* Event Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Event Title
            </label>
            <input
              type="text"
              placeholder="Enter event title"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Event Date */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Event Date
            </label>
            <input
              type="date"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Event Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              placeholder="Write event description..."
              rows="4"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Save Changes
            </button>


            <Link to="/editevent">
            <button className="px-5 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition">
              Cancel
            </button>
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}

