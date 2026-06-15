import { Link } from "react-router-dom";

function MovieDetails() {
  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
      }}
    >
      <div className="container">

        <h1>🎥 Movie Details</h1>

        <div className="card mt-4 p-4">
          <img
            src="https://picsum.photos/600/300"
            alt="Movie Poster"
            className="img-fluid rounded mb-3"
          />

          <h2>Movie Title</h2>

          <p>
            <strong>Genre:</strong> Action / Adventure
          </p>

          <p>
            <strong>Rating:</strong> ⭐ 8.9/10
          </p>

          <p>
            <strong>Duration:</strong> 2h 45m
          </p>

          <p>
            A thrilling cinematic experience packed with action,
            emotion, and stunning visuals.
          </p>

          <div className="mt-3">
            <Link
              to="/movies"
              className="btn btn-secondary me-2"
            >
              Back
            </Link>

            <Link
              to="/theatres"
              className="btn btn-danger"
            >
              Select Theatre
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default MovieDetails;