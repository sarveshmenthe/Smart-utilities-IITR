import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Map from "../components/Map";
import Timetable from "../components/Timetable";
import LostFound from "../components/LostFound";
import { useState } from "react";

function Dashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("map");

  if (!state) {
    navigate("/");
    return null;
  }

  return (
    <div>
      <Navbar
        name={state.name}
        enrollment={state.enrollment}
        setActiveTab={setActiveTab}
      />
      <div className="p-6">
        {activeTab === "map" && <Map />}
        {activeTab === "timetable" && <Timetable />}
        {activeTab === "lostfound" && <LostFound />}
      </div>
    </div>
  );
}

export default Dashboard;
