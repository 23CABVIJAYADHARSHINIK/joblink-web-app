function HRDashboard() {
  return (
    <div className="card p-3 shadow-sm">
      <h5>HR Dashboard</h5>

      <div className="mt-3">
        <p>📄 Jobs Posted: <b>12</b></p>
        <p>👥 Applicants: <b>240</b></p>
        <p>⭐ Shortlisted: <b>48</b></p>
      </div>

      <hr />

      <h6>Recent Candidates</h6>

      <ul className="list-group">
        <li className="list-group-item d-flex justify-content-between">
          Ramesh Kumar <span className="text-success">90%</span>
        </li>
        <li className="list-group-item d-flex justify-content-between">
          Priya Sharma <span className="text-success">88%</span>
        </li>
        <li className="list-group-item d-flex justify-content-between">
          Ajay Verma <span className="text-warning">75%</span>
        </li>
      </ul>
    </div>
  );
}

export default HRDashboard;
