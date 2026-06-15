import { Link } from "react-router-dom";

function MovieCatalog() {
  const movies = [
    "Avengers Endgame",
    "Interstellar",
    "Jawan",
    "Inception",
    "RRR",
    "The Batman",
  ];

  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
      }}
    >
      <h1>🎥 Movie Catalog</h1>

      <div className="row mt-4">
        {movies.map((movie, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card">
              <img
                src={`https://picsum.photos/300/400?random=${index}`}
                className="card-img-top"
                alt={movie}
              />

              <div className="card-body">
                <h5>{movie}</h5>

                <Link
                  to="/movie-details"
                  className="btn btn-danger"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieCatalog;