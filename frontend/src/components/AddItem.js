import React, { useState } from "react";

const AddItem = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:3001/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (!response.ok) throw new Error("Failed to add item");
      const data = await response.json();
      onAdd && onAdd(data);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid col-md-8 mb-4 d-flex justify-content-center align-items-center">
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        width: "50%",
        // maxWidth: "960px",
        marginBottom: "20px",
        gap: "10px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
        required
        style={{ padding: "10px", fontSize: "1rem", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
        required
        rows={10}
        style={{
          padding: "10px",
          fontSize: "1rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          resize: "vertical",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "12px",
          fontSize: "1rem",
          fontWeight: "bold",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = "#0056b3")}
        onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = "#007bff")}
      >
        {loading ? "Adding..." : "Add Item"}
      </button>
      {error && <div style={{ color: "red", fontWeight: "bold" }}>Error: {error}</div>}
    </form>
    </div>
  );
};

export default AddItem;
