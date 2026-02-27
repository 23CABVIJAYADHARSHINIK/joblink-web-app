import defaultImg from "../../assets/defa.png";
import { useEffect, useState } from "react";
import axios from "axios";

function SeekerProfileCard() {
  const [match, setMatch] = useState(0);
  
  const user = JSON.parse(localStorage.getItem("loggedUser"));
    console.log("USER DATA =", user);
  
    const photoUrl = user?.photo
      ? `http://localhost:5000/uploads/${user.photo}`
      : defaultImg;
  
    const skillsArray = user?.skills ? user.skills.split(",") : [];

    useEffect(() => {
      axios
        .get(`http://localhost:5000/api/profile-match?email=${user.email}`)
        .then((res) => {
          setMatch(res.data.match);
        })
        .catch((err) => console.log(err));
    }, []);
  return (
    <div className="card p-3 shadow-sm">
      <div className="text-center">
        <img
          src={photoUrl}
          className="rounded-circle mb-2 img-fluidh"
          style={{ width: "120px", height: "120px", objectFit: "cover" }}
        />
      <h5>{user.fullName}</h5>
      <p className="text-muted">{user.role}</p>
      <p className="text-muted">{user.location}</p>
      </div>

      <hr />

      <h6>About Me</h6>
      <p style={{ fontSize: "14px" }}>
        Passionate fresher skilled in React, JavaScript and UI design.
      </p>

      <h6>Skills</h6>
      <div>
        {skillsArray.map((skill, i) => (
          <span key={i} className="badge bg-primary m-1">
            {skill}
          </span>
        ))}
      </div>
      {/* 🔥 MATCH UI */}
      <h6>Resume Match with Your Role</h6>

      <div className="progress mb-2">
        <div
          className="progress-bar bg-success"
          style={{ width: `${match}%` }}
        >
          {match}%
        </div>
      </div>

      <span className="badge bg-success mb-3">
        {match}% Match for {user.role}
      </span>
    </div>
  );
}

export default SeekerProfileCard;
