import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/health"
        );

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const result: HealthResponse = await response.json();
        setData(result);
      } catch (err: unknown) {
        setError("Unable to connect to backend");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  return (
  
     <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>AI Developer Assistant</h1>

      {loading && <p>Checking backend...</p>}

      {error && <p>{error}</p>}

      {data && (
        <div>
          <h3>{data.message}</h3>
          <p>Backend Status: {data.success ? "Online" : "Offline"}</p>
        </div>
      )}
    </main>
    
  )
}

export default App


interface HealthResponse {
  success: boolean;
  message: string;
  timestamp: string;
}

