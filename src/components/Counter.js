import React, { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(1);
  const [prevCount, setPrevCount] = useState(0);

  useEffect(() => {
    const prevTens = Math.floor(prevCount / 10);
    const newTens = Math.floor(count / 10);

    if (newTens !== prevTens) {
      const direction = newTens > prevTens ? 1 : -1;

      setValue((v) => {
        const updated = v + direction;
        return updated < 1 ? 1 : updated; // prevent value <= 0
      });
    }

    setPrevCount(count);
  }, [count]);

  const handleIn = () => {
    setCount((c) => c + value);
  };

  const handleDe = () => {
    setCount((c) => c - value);
  };

  const handleRe = () => {
    setCount(0);
    setValue(1);
    setPrevCount(0);
  };

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        minHeight: "100vh",
        alignItems: "center",
      }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          width: "400px",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "20px", borderBottom: "1px solid #ddd" }}>
          <h2 style={{ margin: 0 }}>Counter App</h2>
        </div>

        <div style={{ padding: "30px", textAlign: "center" }}>
          <h5 style={{ marginBottom: "20px" }}>Simple Counter Application</h5>

          <p style={{ fontSize: "48px", margin: "20px 0" }}>{count}</p>
          <p style={{ fontSize: "20px", color: "green" }}>Value: {value}</p>

          <div
            style={{ display: "flex", gap: "10px", justifyContent: "center" }}
          >
            <button
              onClick={handleIn}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "blue",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Increment
            </button>

            <button
              onClick={handleRe}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "grey",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Reset
            </button>

            <button
              onClick={handleDe}
              disabled={count === 0}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
