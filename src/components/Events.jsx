  import { Link } from "react-router-dom";
import EventCard from "./EventCard";

const Events = () => {
  return (
    <main className="p-6">
      <h2 className="text-2xl font-semibold mb-2 mt-12">Events</h2>
      <p className="text-gray-700 ">List of Events.</p>
      <Link to="/addevent">
        <button className=" bg-purple-600 text-white px-4 py-2 ml-[1100px] 
        fixed rounded-xl font-medium 
        hover:bg-purple-500 transition duration-300">
          Add New Event
        </button>
      </Link>
      <div className="flex flex-col justify-between gap-3 m-3 p-3">

        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />


      </div>
    </main>
  );
};

export default Events;