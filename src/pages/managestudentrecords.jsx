import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/managestudentrecords.css";
import { UserPen, Plus } from 'lucide-react';
import { useState } from "react";
import AddStudentModal from "./AddStudentModal"; // adjust path if needed

export default function ManageStudentRecords() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openModal, setOpenModal] = useState(false);

  return (
    <div>
      <img src="/images/logo.png" alt="logo" className="logo" />
      <h1 className="school">
        University of Science and Technology of Southern Philippines
      </h1>
      <div className="container1">
        <div
          className={location.pathname === "/" ? "active-item" : "item"}
          onClick={() => navigate("/")}
        >
          <img src="/images/Icon.png" className="icon1" alt="icon" />
          Dashboard
        </div>

        <div
          className={
            location.pathname === "/accesslogs" ? "active-item" : "item"
          }
          onClick={() => navigate("/accesslogs")}
        >
          <img src="/images/Icon (2).png" className="icon3" alt="icon" />
          Access Logs
        </div>
        <div
          className={
            location.pathname === "/managestudentrecords" ? "active-item" : "item"
          }
          onClick={() => navigate("/managestudentrecords")}
        >
          <UserPen className="icon2" alt="icon" />
          Manage Student Records
        </div>
      </div>
            <div className="container2">
        <div className="text1">
          <p>Manage Student Records</p>
        </div>
        <div className="text2">
          <p>Create, update, and manage student information.</p>
        </div>
        <input
          className="search-bar"
          type="text"
          placeholder="Search by name or student ID..."
        ></input>
        <img
          src="/images/search-icon.png"
          className="search-icon"
          alt="search"
        />
        <button className="export-button">Export CSV</button>
        <img
          src="/images/export-icon.png"
          className="export-icon"
          alt="export"
        />
                <div className="buttons">
<button
  className="select-button1"
  onClick={() => setOpenModal(true)}
>
  <Plus className="icon6" /> Add Student Record
</button>        </div>
                <div className="table-container">
          <table className="table">
            <thread>
              <tr>
                <th>Photo</th>
                <th>ID Number</th>
                <th>Name</th>
                <th>Program</th>
                <th>Year</th>
                <th>Validity</th>
                <th>QR Code</th>
                <th>Actions</th>
              </tr>
            </thread>
          </table>
        </div>
    </div> 
    <AddStudentModal
  open={openModal}
  onClose={() => setOpenModal(false)}
/>
</div>
  );
}
