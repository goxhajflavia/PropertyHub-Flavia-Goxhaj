import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => setProperty(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!property) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  return (
    <div className="container mt-5">
      <div className="luxury-card p-5">
        <h1 className="gold-text mb-4">{property.title}</h1>

        <p>{property.description}</p>

        <hr />

        <h3 className="gold-text">
          €{property.price?.toLocaleString()}
        </h3>

        <p><strong>City:</strong> {property.city}</p>
        <p><strong>Address:</strong> {property.address}</p>
        <p><strong>Area:</strong> {property.area} m²</p>
        <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
        <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
        <p><strong>Status:</strong> {property.status}</p>
        <p><strong>Property Type:</strong> {property.propertyType}</p>
      </div>
    </div>
  );
}

export default PropertyDetails;