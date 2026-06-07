import { useEffect, useState } from "react";

function Dashboard() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data))
      .catch((error) => console.log(error));
  }, []);

  const totalProperties = properties.length;
  const availableProperties = properties.filter(
    (property) => property.status === "Available"
  ).length;
  const pendingProperties = properties.filter(
    (property) => property.status === "Pending"
  ).length;
  const soldProperties = properties.filter(
    (property) => property.status === "Sold"
  ).length;

  return (
    <div className="container mt-5 mb-5">
      <div className="text-center mb-5">
        <h1 className="gold-text fw-bold">Admin Dashboard</h1>
        <p className="text-muted">
          Overview of PropertyHub real estate activity
        </p>
      </div>

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="dashboard-card">
            <h2>{totalProperties}</h2>
            <p>Total Properties</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="dashboard-card">
            <h2>{availableProperties}</h2>
            <p>Available</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="dashboard-card">
            <h2>{pendingProperties}</h2>
            <p>Pending</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="dashboard-card">
            <h2>{soldProperties}</h2>
            <p>Sold</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;