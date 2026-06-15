import { Link } from "react-router-dom";

function BookingSummary() {
  return (
    <div className="container mt-5">
      <h1>📋 Booking Summary</h1>

      <p>Movie: Avengers Endgame</p>
      <p>Theatre: PVR</p>
      <p>Seats: S11, S12</p>
      <p>Total: ₹500</p>

      <Link to="/confirmation" className="btn btn-success">
        Confirm Booking
      </Link>
    </div>
  );
}

export default BookingSummary;