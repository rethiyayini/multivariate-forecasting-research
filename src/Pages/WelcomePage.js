import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import Home from "../Components/Home";
import "./WelcomePage.css";
import { BsKey } from "react-icons/bs";

const WelcomePage = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  
  const [diesel, setDiesel] = useState(0);  
  const [tomato, setTomato] = useState(0);  
  const [loading, setLoading] = useState(true);  // To track loading state
  const [error, setError] = useState(null);  // To track errors during API fetch

  // Function to toggle sidebar visibility
  const toggleSidebar = () => {    
    setOpenSidebar(!openSidebar);
  };

  // Function to fetch data from the API




// window.onload = function() {
//   console.log("alert")
//   fetchData()
  
// };
  // UseEffect hook to fetch data when component mounts
  // useEffect(() => {
  //   fetchData();
  // }, []); // Empty dependency array means this runs only once when the component mounts

  return (
    <div>
      <Header />
      {/* Open Sidebar Button */}
      <span className="menu-icon" onClick={toggleSidebar}>
        {/* Add icon or text for menu */}
      </span>

      {/* Sidebar Component */}
      <Sidebar openSidebarToggle={openSidebar} OpenSidebar={toggleSidebar} />
      <Home />
      <p>
        Go back to <Link to="/login">Login</Link>
      </p>

      {/* Display current values of gold, diesel, and tomato */}
      <div>
        {loading ? (
          <p>Loading data...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          <>
            {/* <p>Gold: {gold}</p> */}
            <p>Diesel: {diesel}</p>
            <p>Tomato: {tomato}</p>
          </>
        )}
      </div>

      {/* Buttons to update values locally */}
      {/* <div>
        <button onClick={() => setGold(gold + 1)}>Increase Gold</button>
        <button onClick={() => setDiesel(diesel + 1)}>Increase Diesel</button>
        <button onClick={() => setTomato(tomato + 1)}>Increase Tomato</button>
      </div> */}
    </div>
  );
};

export default WelcomePage;