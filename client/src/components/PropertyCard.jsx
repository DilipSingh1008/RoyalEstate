function PropertyCard({ title, price, location }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>
      <p>Location: {location}</p>
    </div>
  );
}

export default PropertyCard;
