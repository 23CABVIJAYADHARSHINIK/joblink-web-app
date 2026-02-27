import defaultImg from "../../assets/defa.png";

function HRProfileCard() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  console.log("USER DATA =", user);

  const photoUrl = user?.photo
    ? `http://localhost:5000/uploads/${user.photo}`
    : defaultImg;

  const skillsArray = user.skills ? user.skills.split(",") : [];

  return (
    <div className="card p-3 shadow-sm">
      <div className="text-center">
        <img
          src={photoUrl}
          className="rounded-circle mb-2"
          width="100"
          height="100"
        />

        <h5>{user?.fullName}</h5>
        <p className="text-muted">{user?.companyName}</p>
        <p className="text-muted">{user?.location}</p>
      </div>

      <hr />

      <h6>About</h6>
      <p style={{ fontSize: "14px" }}>
        {user?.about || "No description available"}
      </p>

      <h6>Skills</h6>
      <div>
        {skillsArray.map((skill, i) => (
          <span key={i} className="badge bg-primary m-1">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default HRProfileCard;