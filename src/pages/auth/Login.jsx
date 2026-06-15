import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('https://www.shutterstock.com/image-vector/egyptian-game-frame-cartoon-ancient-260nw-2739692011.jpg')",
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
          width: "420px",
          background: "rgba(20,20,20,0.92)",
          color: "white",
          borderRadius: "20px",
          padding: "20px",
          border: "1px solid #333",
        }}
      >
        <div className="text-center mb-4">
          <h1 style={{ color: "#e50914", fontWeight: "bold" }}>
            🎬 CineVerse
          </h1>

          <p style={{ color: "#aaa" }}>
            Book Movies Anytime, Anywhere
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-4">
          <p>
            New User?
            <span
              style={{
                color: "#e50914",
                cursor: "pointer",
                marginLeft: "5px",
              }}
              onClick={() => navigate("/signup")}
            >
              Create Account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;