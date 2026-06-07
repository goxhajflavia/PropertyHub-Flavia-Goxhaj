import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data))
      .catch((error) => console.log(error));
  }, []);

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.city.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      propertyType === "" || property.propertyType === propertyType;

    const matchesStatus = status === "" || property.status === status;

    return matchesSearch && matchesType && matchesStatus;
  });

  const clearFilters = () => {
    setSearch("");
    setPropertyType("");
    setStatus("");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="text-center mb-5">
        <h1 className="gold-text fw-bold">Luxury Properties</h1>
        <p className="text-muted">
          Explore premium real estate opportunities in Albania
        </p>
      </div>

      <div className="luxury-filter-card mb-5">
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-control"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
              <option value="Land">Land</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Available">Available</option>
              <option value="Pending">Pending</option>
              <option value="Sold">Sold</option>
            </select>
          </div>

          <div className="col-md-2">
            <button className="luxury-btn" onClick={clearFilters}>
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        {filteredProperties.length === 0 ? (
          <p className="text-center">No properties found.</p>
        ) : (
          filteredProperties.map((property) => (
            <div className="col-md-4 mb-4" key={property._id}>
              <div className="property-card h-100">
                <div
                  className="property-image"
                  style={{
                    backgroundImage: property.image
                      ? `url(${property.image})`
                      : "linear-gradient(135deg, #0f0f0f, #d4af37)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {!property.image && (
                    <span>{property.propertyType || "Property"}</span>
                  )}
                </div>

                <div className="property-content">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h4>{property.title}</h4>
                    <span className="status-badge">{property.status}</span>
                  </div>

                  <p className="property-description">
                    {property.description}
                  </p>

                  <h3 className="gold-text">
                    €{Number(property.price).toLocaleString()}
                  </h3>

                  <div className="property-info">
                    <span>📍 {property.city}</span>
                    <span>📐 {property.area} m²</span>
                  </div>

                  <div className="property-info">
                    <span>🛏 {property.bedrooms || 0} Bedrooms</span>
                    <span>🛁 {property.bathrooms || 0} Bathrooms</span>
                  </div>

                  <Link
                    to={`/property/${property._id}`}
                    className="btn luxury-btn w-100 mt-3"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Properties;