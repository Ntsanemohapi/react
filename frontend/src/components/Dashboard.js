import React from 'react';
import StudentDashboard from './StudentDashboard';
import LecturerDashboard from './LecturerDashboard';
import PLDashboard from './PLDashboard';
import PRLDashboard from './PRLDashboard';
import './Dashboard.css';

export default function Dashboard(){
  const role = localStorage.getItem('role');
  return (
    <div className="dashboard-container">
      {(() => {
        switch(role){
          case 'student': return <StudentDashboard/>;
          case 'lecturer': return <LecturerDashboard/>;
          case 'prl': return <PRLDashboard/>;
          case 'pl': return <PLDashboard/>;
          default: return <div>Please login</div>;
        }
      })()}
    </div>
  );
}
