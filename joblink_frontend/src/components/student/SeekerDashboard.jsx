import { useEffect, useState } from "react";
import axios from "axios";

function SeekerDashboard() {

  const [jobs, setJobs] = useState([]);

  const user = JSON.parse(localStorage.getItem("loggedUser"));

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/jobs-with-match?email=${user.email}`)
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="card p-3 shadow-sm">
      <h5>Seeker Dashboard</h5>

      <div className="mt-3">
        <p>📄 Applications Sent: <b>15</b></p>
        <p>⭐ Shortlisted: <b>5</b></p>
        <p>📞 Interviews: <b>2</b></p>
      </div>

      <hr />

      <h6>Recent Activity</h6>

      <ul className="list-group">
        <li className="list-group-item">
          Applied to Frontend Developer - Infosys
        </li>
        <li className="list-group-item">
          Applied to React Developer - TCS
        </li>
        <li className="list-group-item">
          Profile Updated
        </li>
      </ul>
    </div>
  );
}

export default SeekerDashboard;