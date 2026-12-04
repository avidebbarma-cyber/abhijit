"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Home() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then(setHealth)
      .catch(() => setError("Cannot reach the backend"));
  }, []);

  return (
    <main className={styles.main}>
      <h1>Abhijit</h1>
      <p>Next.js + FastAPI + PostgreSQL</p>
      <section className={styles.status}>
        <h2>System status</h2>
        {error && <p className={styles.bad}>{error}</p>}
        {!error && !health && <p>Checking…</p>}
        {health && (
          <ul>
            <li>
              Backend: <strong className={styles.good}>{health.status}</strong>
            </li>
            <li>
              Database:{" "}
              <strong className={health.database === "ok" ? styles.good : styles.bad}>
                {health.database}
              </strong>
            </li>
          </ul>
        )}
      </section>
    </main>
  );
}
