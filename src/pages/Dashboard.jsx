import React from 'react';

import Cards from "../components/Cards";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";


export default function Dashboard({setPage}){
  const user = JSON.parse(localStorage.getItem("user"));
  return(
    <div className="container">
      <Sidebar />
      <div className="main">
        {/*  Dashboard Header */}
        <div className="dashboard-header">
          <h2>
            Welcome, <span>{user?.userName}</span> 
          </h2>
        </div>

      

        {/* Content */}
        <h3 className="section-title">Available Tests</h3>
        <Cards setPage={setPage} />

      </div>
    </div>
  );
}
