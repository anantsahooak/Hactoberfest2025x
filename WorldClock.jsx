import React, { useState, useEffect } from "react";

const WorldClock = () => {
  const [newYorkTime, setNewYorkTime] = useState("");
  const [moscowTime, setMoscowTime] = useState("");

  const updateTime = () => {
    const now = new Date();
    const nyTime = now.toLocaleString("en-US", {
      timeZone: "America/New_York",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const moscow = now.toLocaleString("en-US", {
      timeZone: "Europe/Moscow",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setNewYorkTime(nyTime);
    setMoscowTime(moscow);
  };

  useEffect(() => {
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>World Clock</h2>
      <p><strong>New York (USA):</strong> {newYorkTime}</p>
      <p><strong>Moscow (Russia):</strong> {moscowTime}</p>
    </div>
  );
};

export default WorldClock;
