import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/message");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setMessage(data?.message || "No message received");
      } catch (err) {
        console.error("Error fetching message:", err);
        setError("Failed to load message");
      }
    };

    fetchMessage();
  }, []);

  return (
    <main>
      <h1>Welcome back</h1>
      {error ? (
        <h2 style={{ color: "red" }}>{error}</h2>
      ) : (
        <h2>Message: {message}</h2>
      )}
    </main>
  );
}

export default App;
