import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#f2f4f8", minHeight: "100vh" }}>

      {/* HEADER */}
      <div
        className="text-white text-center py-4"
        style={{ background: "linear-gradient(90deg,#3a6ccf,#5b86e5)" }}
      >
        <h2 className="fw-bold m-0">JobLink - AI Resume Matching System</h2>
      </div>

      {/* CENTER WRAPPER */}
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "calc(100vh - 100px)" }}
      >
        <div className="container">

          <h3 className="text-center mb-5 fw-semibold">Who are you?</h3>

          <div className="row justify-content-center g-4">

            {/* STUDENT */}
            <div className="col-12 col-md-6 col-lg-5">
              <div className="card shadow-lg border-0 text-center p-4 h-100">

                <div className="mb-3">
                  <i className="bi bi-person-circle" style={{ fontSize: "70px", color: "#4e73df" }}></i>
                </div>

                <h5 className="fw-bold">I am a Job Seeker / Student</h5>
                <p className="text-muted">Find and apply to suitable jobs</p>

                <button
                  className="btn btn-primary mt-3 w-100"
                  onClick={() => navigate("/register?role=student")}
                >
                  Sign Up as Job Seeker
                </button>
              </div>
            </div>

            {/* RECRUITER */}
            <div className="col-12 col-md-6 col-lg-5">
              <div className="card shadow-lg border-0 text-center p-4 h-100">

                <div className="mb-3">
                  <i className="bi bi-building" style={{ fontSize: "70px", color: "#4e73df" }}></i>
                </div>

                <h5 className="fw-bold">I am an HR / Recruiter</h5>
                <p className="text-muted">Post jobs and manage candidates</p>

                <button
                  className="btn btn-primary mt-3 w-100"
                  onClick={() => navigate("/register?role=recruiter")}
                >
                  Sign Up as Recruiter
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default RoleSelection;