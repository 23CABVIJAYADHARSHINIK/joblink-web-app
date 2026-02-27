import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function PostedJobs() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  const [jobs, setJobs] = useState([]);

  const email = localStorage.getItem("loggedUser")
    ? JSON.parse(localStorage.getItem("loggedUser")).email
    : "";

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/jobs?email=${email}`)
      .then(res => setJobs(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this job?");

    if (!confirmDelete) {
      return; // user cancel pannita stop
    }

    try {
      await axios.delete(`http://localhost:5000/api/jobs/${id}`);

      alert("Job Deleted Successfully 🗑️");

      setJobs(jobs.filter((job) => job.id !== id));

    } catch (err) {
      console.log(err);
      alert("Error deleting job ❌");
    }
  };

  return (
    <div className="container mt-4">

      {/* ➕ Add Job Card */}
      <div className="card mb-4 shadow-sm text-center p-4 border-primary" 
        onClick={() => navigate("/add-job")}
        style={{cursor:"pointer"}}>
          <h4 className="text-primary">➕ Add Job Post</h4>
      </div>

      {/* Job List */}
      {jobs.length === 0 ? (
        <div className="alert alert-secondary text-center">
          No Jobs Posted Yet 😔
        </div>
        ) : (
        <div className="row">
          {jobs.map((job) => (
            <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{job.jobTitle}</h5>
                  <h6 className="text-muted">{job.companyName}</h6>

                  <p className="mt-3 mb-2">
                    💰 <strong>{job.salary} LPA</strong>
                  </p>

                  <p className="mb-2">
                    📍 {job.location}
                  </p>

                  <span className="badge bg-primary">
                    {job.jobType}
                  </span>

                  <div className="d-flex gap-2 mt-3">
                    <button className="btn btn-success btn-sm w-100">
                      View Applicants
                    </button>
                    <button className="btn btn-danger btn-sm w-100"
                      onClick={() => handleDelete(job.id)}>
                        Delete
                    </button>
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default PostedJobs;