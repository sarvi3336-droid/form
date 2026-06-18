import "./App.css";

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Form Submitted Successfully!");
  };

  return (
    <div className="container">

  <img
    src="/sarvi.jpg"
    alt="Profile"
    className="profile"
  />

  <div className="form-box">
    <h2>Student Attendance</h2>

    <form onSubmit={(e) => {
      e.preventDefault();
      alert("✅ Form Submitted Successfully!");
    }}>

      <label>Student Name</label>
      <input type="text" />

      <label>Register Number</label>
      <input type="text" />

      <label>Department</label>
      <input type="text" />

      <label>Date</label>
      <input type="date" />

      <label>Status</label>
      <select>
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button type="submit">Submit</button>

    </form>
  </div>

</div>
  );
}

export default App;