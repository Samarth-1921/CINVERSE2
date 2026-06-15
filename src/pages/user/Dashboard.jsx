import { Link } from "react-router-dom";

function Dashboard() {
  const cards = [
    {
      title: "Movie Catalog",
      icon: "🎬",
      path: "/movies",
      gradient: "linear-gradient(135deg,#ff512f,#dd2476)",
    },
    {
      title: "Movie Details",
      icon: "🎥",
      path: "/movie-details",
      gradient: "linear-gradient(135deg,#00c6ff,#0072ff)",
    },
    {
      title: "Theatre Selection",
      icon: "🏢",
      path: "/theatres",
      gradient: "linear-gradient(135deg,#11998e,#38ef7d)",
    },
    {
      title: "Showtime",
      icon: "🕒",
      path: "/showtimes",
      gradient: "linear-gradient(135deg,#8e2de2,#4a00e0)",
    },
    {
      title: "Seat Selection",
      icon: "💺",
      path: "/seats",
      gradient: "linear-gradient(135deg,#f7971e,#ffd200)",
    },
    {
      title: "Booking Summary",
      icon: "📋",
      path: "/summary",
      gradient: "linear-gradient(135deg,#fc466b,#3f5efb)",
    },
    {
      title: "Confirmation",
      icon: "✅",
      path: "/confirmation",
      gradient: "linear-gradient(135deg,#56ab2f,#a8e063)",
    },
    {
      title: "Admin Panel",
      icon: "⚙️",
      path: "/admin",
      gradient: "linear-gradient(135deg,#434343,#000000)",
    },
    {
      title: "Owner Panel",
      icon: "🏬",
      path: "/owner",
      gradient: "linear-gradient(135deg,#ff9966,#ff5e62)",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "40px",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h1
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "3rem",
            }}
          >
            🎬 CineVerse Dashboard
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              fontSize: "1.2rem",
            }}
          >
            Your Ultimate Movie Booking Platform
          </p>
        </div>

        <div className="row">
          {cards.map((card, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div
                className="card border-0 shadow-lg"
                style={{
                  background: card.gradient,
                  borderRadius: "20px",
                  color: "white",
                  minHeight: "220px",
                }}
              >
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div style={{ fontSize: "3rem" }}>
                      {card.icon}
                    </div>

                    <h3 className="mt-3">
                      {card.title}
                    </h3>
                  </div>

                  <Link
                    to={card.path}
                    className="btn btn-light"
                  >
                    Open
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;