import { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [shortcode, setShortCode] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    show: false,
    date: "",
    count: "",
  });

  const Convert = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orgUrl: url }),
      });

      const data = await response.json();
      if (data.success) {
        setShortCode(data.shortCode);
        setError("");
      } else {
        setError(data.error || "Failed to shorten URL");
      }
    } catch (error) {
      setError("Network error occurred",error);
    }
  };

  const Redirect = () => {
    if (!shortcode) return;
    window.location.href = `http://localhost:3000/api/${shortcode}`;
  };

  const GetStats = async () => {
    if (!shortcode) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/stats/${shortcode}`
      );
      const data = await response.json();

      if (data.success) {
        setStats({
          show: true,
          date: data.createdAt,
          count: data.clickCount,
        });
      } else {
        setError(data.message || "Failed to get stats");
      }
    } catch (error) {
      setError("Network error occurred",error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>URL Shortener</h1>
      <form onSubmit={Convert} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to shorten"
            style={styles.input}
          />
        </div>
        {error && <p style={styles.error}>{error}</p>}
        {shortcode && (
          <div style={styles.shortUrlContainer}>
            <p style={styles.shortUrlText}>
              Short URL:{" "}
              <span style={styles.shortUrlLink} onClick={Redirect}>
                http://localhost:3000/api/{shortcode}
              </span>
            </p>
          </div>
        )}
        {stats.show && (
          <div style={styles.statsContainer}>
            <p>Created at: {stats.date}</p>
            <p>Click count: {stats.count}</p>
          </div>
        )}
        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.button}>
            Convert
          </button>
          <button type="button" onClick={GetStats} style={styles.button}>
            Get Stats
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "20px",
    textAlign: "center",
  },
  title: {
    color: "#333",
    marginBottom: "30px",
  },
  form: {
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    boxSizing: "border-box",
  },
  error: {
    color: "red",
    margin: "10px 0",
  },
  shortUrlContainer: {
    margin: "20px 0",
  },
  shortUrlText: {
    fontSize: "16px",
  },
  shortUrlLink: {
    color: "blue",
    cursor: "pointer",
    textDecoration: "underline",
  },
  statsContainer: {
    margin: "20px 0",
    padding: "10px",
    backgroundColor: "#f9f9f9",
    borderRadius: "4px",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default App;
