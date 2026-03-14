function Properties() {
  const sampleProperties = [
    { id: 1, title: "Luxury Villa", price: 5000000, location: "Jaipur" },
    { id: 2, title: "City Apartment", price: 2500000, location: "Delhi" },
  ];

  return (
    <div>
      <h1>Properties</h1>
      {sampleProperties.map((prop) => (
        <div key={prop.id} className="property-card">
          <h3>{prop.title}</h3>
          <p>Price: ₹{prop.price}</p>
          <p>Location: {prop.location}</p>
        </div>
      ))}
    </div>
  );
}

export default Properties; // ✅ default export
