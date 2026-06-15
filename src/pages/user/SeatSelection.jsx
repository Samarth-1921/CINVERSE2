function SeatSelection() {
  const seats = [];

  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 8; col++) {
      seats.push(`S${row}${col}`);
    }
  }

  return (
    <div className="container mt-5">
      <h1>💺 Seat Selection</h1>

      <div className="row mt-4">
        {seats.map((seat) => (
          <div className="col-2 mb-3" key={seat}>
            <button className="btn btn-success w-100">
              {seat}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeatSelection;