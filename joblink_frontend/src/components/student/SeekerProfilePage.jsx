import SeekerProfileCard from "./SeekerProfileCard";
import MatchedJobs from "./MatchedJobs";
import SeekerDashboard from "./SeekerDashboard";
import { useEffect, useState } from "react";


function SeekerProfilePage() {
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
          <SeekerProfileCard user={user} />
        </div>

        <div className="col-md-6">
          <MatchedJobs />
        </div>

        <div className="col-md-3">
          <SeekerDashboard />
        </div>

      </div>
    </div>
  );
}

export default SeekerProfilePage;
