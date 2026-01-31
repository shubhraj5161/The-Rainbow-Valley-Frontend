import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import AllFlats from "./components/AllFlats";
import Dues from "./components/Dues";
import Employees from "./components/Employees";
import Events from "./components/Events";
import AddFlat from "./components/AddFlat";
import AddEmployee from "./components/AddEmployee";
import AddEvent from "./components/AddEvent";
import EditFlat from "./components/EditFlat";
import EditEmployee from "./components/EditEmployee";
import EditEvent from "./components/EditEvent";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<AllFlats />} />
      
          <Route path="/dues" element={<Dues />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/events" element={<Events />} />
          <Route path="/flats/addflat" element={<AddFlat />} />
          <Route path="/addemployee" element={<AddEmployee />} />
          <Route path="/addevent" element={<AddEvent />} />
          <Route path="/editflat/:id" element={<EditFlat />} />
          <Route path="/editemployee/:id" element={<EditEmployee />} />
          <Route path="/editevent/:id" element={<EditEvent />} />
          <Route path="/deleteflat/:id" element={<AllFlats />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
