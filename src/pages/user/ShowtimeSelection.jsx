import { Link } from "react-router-dom";

function ShowtimeSelection() {
  return (
    <div className="container mt-5">
      <h1>🕒 Select Showtime</h1>

      <button className="btn btn-outline-primary m-2">
        10:00 AM
      </button>

      <button className="btn btn-outline-primary m-2">
        2:00 PM
      </button>

      <button className="btn btn-outline-primary m-2">
        7:00 PM
      </button>

      <br />

      <Link to="/seats" className="btn btn-success mt-4">
        Continue
      </Link>
    </div>
  );
}

export default ShowtimeSelection;