import React from 'react';
import  { useState, useEffect } from 'react';
import {  Routes, Route, Outlet } from 'react-router-dom';  
import Home from './View/MainComponent/Home'; // Assuming you have a Home component
import ExploreMaterial from '../StudentModule/View/MainComponent/ExploreMaterial'; // Assuming you have an ExploreMaterial component
import Logout from '../Registration/Logout'; // Assuming you have a Logout component
import ExploreMore from './View/MainComponent/ExploreMore';


function StudentIndex({isLoggedIn}) {
  const [userState, setUserState] = useState(null);

    useEffect(() => {
        // Retrieve userState from localStorage
        const savedUserState = localStorage.getItem('userState');
        if (savedUserState) {
            setUserState(JSON.parse(savedUserState));
        } else {
            // Handle case where userState is not found (e.g., user is not logged in)
            console.log('No user data found in local storage');
        }
    }, []);
  return (
    <div className="app">
      <main>
        <Routes>
          <Route path="/" element={<Home username={userState}/>} />
          <Route path="/explore-material/:id" element={<ExploreMaterial username={userState} />} />
          <Route path="/explore-more" element={<ExploreMore username={userState} />} />
          <Route path="/logout" element={<Logout />} />   
        </Routes>
        <Outlet />
      </main>
    </div>
  );
}

export default StudentIndex;