"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Form from "../components/Form";

export default function FormPage() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() !== "") {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1 style={{ fontSize: "30px" }}>Welcome Page</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ 
            marginBottom: "10px",
            marginTop: "10px",
            marginLeft: "5px" }}>
          <label htmlFor="name">Enter your name: </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            style={{ 
                marginLeft: "0px", 
                padding: "5px",
                display: "block",
                width: "250px",
                marginTop: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
            }}
          />
        </div>

        <button type="submit" style={{ 
            padding: "3px",
            marginRight: "10px",
            marginLeft: "5px",
            border: "1px solid white",
            borderRadius: "5px",
            backgroundColor: "#9C65B8", }}>
          Submit
        </button>
      </form>

      <Form name={name} submitted={submitted} />
    </div>
  );
}