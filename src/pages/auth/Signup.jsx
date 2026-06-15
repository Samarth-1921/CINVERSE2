import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('https://t3.ftcdn.net/jpg/02/64/32/70/360_F_264327046_eUUR4lfzqhFrwU2KYdlV9rsLYfpydIH7.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "500px",
          background: "rgba(20,20,20,0.92)",
          color: "white",
          borderRadius: "20px",
          padding: "30px",
          border: "1px solid #333",
        }}
      >
        <div className="text-center mb-4">
          <h1
            style={{
              color: "#e50914",
              fontWeight: "bold",
            }}
          >
            🎬 CineVerse
          </h1>

          <h4>Create Your Account</h4>

          <p style={{ color: "#aaa" }}>
            Join the ultimate movie booking experience
          </p>
        </div>

        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Full Name"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email Address"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100"
          >
            Create Account
          </button>
        </form>

        <div className="text-center mt-4">
          <p style={{ color: "#ccc" }}>
            Already have an account?
          </p>

          <button
            className="btn btn-outline-light"
            onClick={() => navigate("/")}
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;