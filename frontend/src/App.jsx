import { useState, useEffect } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [action, setAction] = useState("weather");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const runWorkflow = async () => {
    try {
      const res = await fetch(`${backendUrl}/run-workflow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, action }),
      });
      const data = await res.json();
      setResult(data);

      // Refresh history
      fetchHistory();
    } catch (err) {
      console.error(err);
      setResult({ error: "Something went wrong" });
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${backendUrl}/history`);
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Mini Workflow Automation</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Enter prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ width: "300px", marginRight: "10px", padding: "5px" }}
        />
        <select value={action} onChange={(e) => setAction(e.target.value)} style={{ padding: "5px" }}>
          <option value="weather">Weather</option>
          <option value="github">GitHub</option>
          <option value="news">News</option>
        </select>
        <button onClick={runWorkflow} style={{ marginLeft: "10px", padding: "5px 10px" }}>Run Workflow</button>
      </div>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Latest Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <h3>History (Last 10 runs):</h3>
        {history.length === 0 ? (
          <p>No history yet.</p>
        ) : (
          <ul>
            {history.map((run) => (
              <li key={run.id}>
                <strong>{run.action}</strong>: {run.final_result} <em>({new Date(run.created_at).toLocaleTimeString()})</em>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;

