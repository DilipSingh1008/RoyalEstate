import { useParams } from "react-router-dom";

function PropertyDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>Property Details</h1>
      <p>Property ID: {id}</p>
    </div>
  );
}

export default PropertyDetails; // ✅ default export
