import Sidebar from "../components/Sidebar";

export default function About() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <Sidebar />
      <section>
        <h1>About Page</h1>
        <p>This page uses the Sidebar component.</p>
      </section>
    </div>
  );
}