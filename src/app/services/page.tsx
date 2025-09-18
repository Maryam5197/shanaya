import React from "react";

const ServicesPage = () => {
  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2>💡 Our Electricity Services</h2>
      <p>
        PowerGrid Electricity provides a wide range of energy solutions designed 
        to meet the needs of households, businesses, and industries.
      </p>

      <h3>🏠 Domestic Plans</h3>
      <img src="/domestic.jpg" alt="Domestic Electricity" width={200} />
      <ul>
        <li>Reliable power supply for homes</li>
        <li>Affordable monthly billing options</li>
        <li>24/7 customer service support</li>
      </ul>

      <h3>🏭 Industrial Solutions</h3>
      <img src="/industrial.jpg" alt="Industrial Electricity" width={200} />
      <ul>
        <li>High-voltage power for factories & industries</li>
        <li>Custom load plans based on usage</li>
        <li>Dedicated technical support teams</li>
      </ul>

      <h3>🌞 Renewable Energy (Solar & Wind)</h3>
      <img src="/solar.jpg" alt="Solar Energy" width={200} />
      <ul>
        <li>Solar panel installation for homes & businesses</li>
        <li>Wind power projects for large-scale industries</li>
        <li>Hybrid solutions combining traditional and renewable sources</li>
      </ul>

      <h3>🔧 Additional Services</h3>
      <ul>
        <li>Smart meter installation</li>
        <li>Online billing & payment system</li>
        <li>Energy efficiency consultancy</li>
      </ul>

      <p>
        Our mission is to provide affordable, sustainable, and 
        uninterrupted electricity to every customer.
      </p>
    </div>
  );
};

export default ServicesPage;
