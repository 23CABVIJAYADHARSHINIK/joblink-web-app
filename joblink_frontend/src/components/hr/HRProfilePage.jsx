import { useEffect, useState } from "react";
import HRProfileCard from "./HRProfileCard";
import PostedJobs from "./PostedJobs";
import HRDashboard from "./HRDashboard";

function HRProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("loggedUser");
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container-fluid mt-4">
      <div className="row">

        <div className="col-md-3">
          <HRProfileCard user={user} />
        </div>

        <div className="col-md-6">
          <PostedJobs />
        </div>

        <div className="col-md-3">
          <HRDashboard />
        </div>

      </div>
    </div>
  );
}

export default HRProfilePage;