function Booking() {
  return (
    <div>
      <h1>Booking</h1>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="text" placeholder="Car Model" required />
        <input type="date" required />
        <button>Book Now</button>
      </form>
    </div>
  );
}
export default Booking;
