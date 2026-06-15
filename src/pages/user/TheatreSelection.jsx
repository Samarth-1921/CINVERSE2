import { Link } from "react-router-dom";

function TheatreSelection() {
  return (
    <div className="container mt-5">
      <h1>🏢 Select Theatre</h1>

      <div className="list-group">
        <button className="list-group-item">
          PVR Cinemas
        </button>

        <button className="list-group-item">
          INOX
        </button>

        <button className="list-group-item">
          Cinepolis
        </button>
      </div>

      <Link to="/showtimes" className="btn btn-primary mt-4">
        Continue
      </Link>
    </div>
  );
}

export default TheatreSelection;