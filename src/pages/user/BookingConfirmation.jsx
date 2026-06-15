import { Link } from "react-router-dom";

function BookingConfirmation() {
  return (
    <div className="container mt-5 text-center">
      <h1>✅ Booking Confirmed</h1>

      <h3>Your ticket has been booked successfully.</h3>

      <Link to="/dashboard" className="btn btn-primary mt-3">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default BookingConfirmation;