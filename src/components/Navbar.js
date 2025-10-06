function Navbar({ name, enrollment, setActiveTab }) {
  return (
    <div className="flex justify-between items-center bg-blue-600 text-white px-6 py-3">
      <div className="space-x-6">
        <button onClick={() => setActiveTab("map")}>Map</button>
        <button onClick={() => setActiveTab("timetable")}>Timetable</button>
        <button onClick={() => setActiveTab("lostfound")}>Lost & Found</button>
      </div>
      <div>
        Welcome, <b>{name}</b> ({enrollment})
      </div>
    </div>
  );
}

export default Navbar;
