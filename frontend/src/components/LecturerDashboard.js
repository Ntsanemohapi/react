import React,{useState,useEffect} from 'react';
import LecturerForm from './LecturerForm';
import ReportsList from './ReportsList';

export default function LecturerDashboard(){
 const [classes,setClasses]=useState([]);
 async function loadClasses(){
  const token=localStorage.getItem('token');
  const res=await fetch('/api/classes',{headers:{'Authorization':'Bearer '+token}});
  if(res.ok){setClasses(await res.json());}
 }
 useEffect(()=>{loadClasses();},[]);
 return(
  <div className="container-fluid">
    <div className="row">
      <div className="col-12">
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-warning text-white">
            <h4 className="card-title mb-0">Lecturer Dashboard</h4>
          </div>
          <div className="card-body">
            <p className="text-muted">Submit reports, view your reports, and view classes.</p>

            <div className="row">
              <div className="col-12">
                <div className="card mb-3">
                  <div className="card-header">
                    <h6 className="mb-0">Submit Lecture Report</h6>
                  </div>
                  <div className="card-body">
                    <LecturerForm/>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="card mb-3">
                  <div className="card-header">
                    <h6 className="mb-0">Your Classes</h6>
                  </div>
                  <div className="card-body">
                    {classes.map(c=><div key={c.id} className="border rounded p-2 mb-2 bg-light">
                      <strong>{c.name}</strong><br/>
                      <small className="text-muted">Venue: {c.venue} | Time: {c.scheduled_time} | Registered: {c.total_registered}</small>
                    </div>)}
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card mb-3">
                  <div className="card-header">
                    <h6 className="mb-0">Your Reports</h6>
                  </div>
                  <div className="card-body">
                    <ReportsList/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
 );
}
