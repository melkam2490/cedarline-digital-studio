"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const token = sessionStorage.getItem("access");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/dashboard/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Could not load your account. Please log in again.");
        }

        const data = await response.json();

        setUsername(data.username);
        setEmail(data.email);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [router]);

  function handleLogout() {
    sessionStorage.removeItem("access");
    sessionStorage.removeItem("refresh");
    router.push("/login");
  }

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading your dashboard...</p>;
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        color: "#0f172a",
      }}
    >
      <button onClick={handleLogout} style={{ float: "right", padding: "10px 20px" }}>
        Log Out
      </button>

      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Welcome, {username}!
      </h1>

      <p>Your Cedarline Digital Studio dashboard.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <section style={{ marginTop: "25px" }}>
        <h2>My Profile</h2>
        <p>Username: {username}</p>
        <p>Email: {email}</p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "35px",
        }}
      >
        <div style={{ background: "white", padding: "25px", borderRadius: "12px" }}>
          <h2>My Projects</h2>
          <p>View your website projects.</p>
        </div>

        <div style={{ background: "white", padding: "25px", borderRadius: "12px" }}>
          <h2>Project Status</h2>
          <p>Track your project progress.</p>
        </div>

        <div style={{ background: "white", padding: "25px", borderRadius: "12px" }}>
          <h2>Invoices</h2>
          <p>View your payments and invoices.</p>
        </div>
      </section>
    </main>
  );
}