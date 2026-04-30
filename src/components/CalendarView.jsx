export default function CalendarView({ selectedDate, onDateChange }) {
  return (
    <section className="card">
      <h2>Select Date</h2>
      <input
        className="input"
        type="date"
        value={selectedDate}
        onChange={(e) => onDateChange(e.target.value)}
      />
    </section>
  );
}
