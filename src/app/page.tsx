import React from "react";

const HomePage = () => {
  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2>⚡ Welcome to PowerGrid Electricity</h2>
      <img
        src="/electricity.jpg"
        alt="Electricity Power Plant"
        style={{
          width: "50%",
          maxWidth: "400px",
          height: "auto",
          borderRadius: "12px",
          margin: "20px 0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      />
      <p>
        PowerGrid Electricity is committed to providing safe, reliable, and 
        affordable electricity to homes, industries, and businesses. 
      </p>
      <p>
        With modern infrastructure and sustainable energy solutions, 
        we ensure that our customers never face a power shortage. 
        Our goal is to light up every home and empower industries.
      </p>
    </div>
  );
};

export default HomePage;
