import React, { useState } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [type, setType] = useState("Sick Leave");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [search, setSearch] = useState("");

  const [leaves, setLeaves] = useState(() => {
    return JSON.parse(localStorage.getItem("leaves")) || [];
  });

  function save(data) {
    localStorage.setItem("leaves", JSON.stringify(data));
  }

  function applyLeave(e) {
    e.preventDefault();

    if (name === "" || from === "" || to === "") {
      alert("Fill all fields");
      return;
    }

    let newLeave = {
      employeeName: name,
      leaveType: type,
      fromDate: from,
      toDate: to,
      status: "Pending"
    };

    let updated = [newLeave, ...leaves];

    setLeaves(updated);
    save(updated);

    setName("");
    setFrom("");
    setTo("");
    setType("Sick Leave");
  }

  function changeStatus(i, status) {
    let updated = [...leaves];
    updated[i].status = status;

    setLeaves(updated);
    save(updated);
  }

  function removeLeave(i) {
    let updated = leaves.filter((x, index) => index !== i);

    setLeaves(updated);
    save(updated);
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>HR Panel</h2>
        <p>Home</p>
        <p>Leaves</p>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* ✅ HEADING ADDED HERE */}
        <h1 className="title">HR Employee Leave Tracker</h1>

        <input
          placeholder="Search employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchBox"
        />

        <form className="form" onSubmit={applyLeave}>

          <input
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Sick Leave</option>
            <option>Casual Leave</option>
            <option>Annual Leave</option>
          </select>

          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />

          <button>Apply</button>

        </form>

        {
          leaves
            .filter((l) =>
              l.employeeName.toLowerCase().includes(search.toLowerCase())
            )
            .map((l, i) => (
              <div className="leaveCard" key={i}>

                <h3>{l.employeeName}</h3>
                <p>{l.leaveType}</p>
                <p>{l.fromDate} - {l.toDate}</p>

                <span className={`status ${l.status}`}>
                  {l.status}
                </span>

                <div className="btnGroup">

                  <button onClick={() => changeStatus(i, "Approved")}>
                    Approve
                  </button>

                  <button onClick={() => changeStatus(i, "Rejected")}>
                    Reject
                  </button>

                  <button onClick={() => removeLeave(i)}>
                    Delete
                  </button>

                </div>

              </div>
            ))
        }

      </div>

    </div>
  );
}

export default App;