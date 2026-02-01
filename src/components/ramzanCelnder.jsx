import React, { useState } from "react";
import "./RamzanCalendar.css";

const RamzanCalendar = () => {
  const [date, setDate] = useState("");
  const [timings, setTimings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Example: Karachi coordinates
  const LATITUDE = 24.8607;
  const LONGITUDE = 67.0011;

  const fetchTimings = async () => {
    if (!date) return;

    setLoading(true);
    setError("");
    setTimings(null);

    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timings/${date}?latitude=${LATITUDE}&longitude=${LONGITUDE}&method=2`
      );

      const data = await response.json();

      if (data.code !== 200) {
        throw new Error("Failed to fetch prayer times");
      }

      setTimings({
        sehri: data.data.timings.Fajr,
        iftari: data.data.timings.Maghrib,
      });
    } catch (err) {
      setError("Unable to load prayer times");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ramzan-container">
      <h1>Ramzan Calendar</h1>

      <div className="input-group">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={fetchTimings}>Check Timings</button>
      </div>

      {loading && <p className="info">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {timings && (
        <div className="card">
          <h2>{date}</h2>
          <div className="time-row">
            <span>🌙 Sehri Ends</span>
            <strong>{timings.sehri}</strong>
          </div>
          <div className="time-row">
            <span>🌇 Iftar Time</span>
            <strong>{timings.iftari}</strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default RamzanCalendar;
