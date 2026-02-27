import { useEffect, useState } from "react";
import axios from "axios";

function MatchedJobs() {
  const [jobs, setJobs] = useState([]);
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/jobs-with-match?email=${user.email}`)
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-3">
      <h4 className="mb-4 fw-bold">✅ Matched Jobs</h4>

      {jobs.length === 0 ? (
        <p>No matched jobs found</p>
      ) : (
        jobs.map((job) => (
          <div className="card shadow-sm p-3 mb-3 border-0 rounded-4" key={job.id}>
            
            {/* Top Section */}
            <div className="d-flex justify-content-between align-items-center">

              <div className="d-flex align-items-center gap-3">
                
                {/* Company Logo Placeholder */}
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "#e3f2fd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px"
                  }}
                >
                  🏢
                </div>

                <div>
                  <h5 className="mb-0">{job.jobTitle}</h5>
                  <small className="text-muted">{job.companyName}</small>
                </div>

              </div>

              {/* Match Badge */}
              <span className="badge bg-success fs-6 px-3 py-2">
                {job.match}%
              </span>
            </div>

            {/* Location + Salary */}
            <div className="d-flex justify-content-between mt-3 text-muted">
              <span>📍 {job.location}</span>
              <span>💰 {job.salary}</span>
            </div>

            {/* Apply Button */}
            <div className="text-end mt-3">
              <button className="btn btn-success px-4">
                Apply Now
              </button>
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default MatchedJobs;