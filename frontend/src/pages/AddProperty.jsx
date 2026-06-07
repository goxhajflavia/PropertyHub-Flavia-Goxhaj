import { useState } from "react";
import axios from "axios";

function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    city: "",
    address: "",
    area: "",
    bedrooms: "",
    bathrooms: "",
    propertyType: "",
    status: "Available",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/properties", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Property Added Successfully!");

      setFormData({
        title: "",
        description: "",
        price: "",
        city: "",
        address: "",
        area: "",
        bedrooms: "",
        bathrooms: "",
        propertyType: "",
        status: "Available",
        image: "",
      });
    } catch (error) {
      console.log(error);
      alert("Error adding property");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="luxury-card mx-auto" style={{ maxWidth: "760px" }}>
        <h1 className="gold-text text-center mb-4">Add Luxury Property</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control mb-3" name="title" placeholder="Property Title" value={formData.title} onChange={handleChange} required />

          <textarea className="form-control mb-3" rows="4" name="description" placeholder="Property Description" value={formData.description} onChange={handleChange} required />

          <div className="row">
            <div className="col-md-6">
              <input type="number" className="form-control mb-3" name="price" placeholder="Price (€)" value={formData.price} onChange={handleChange} required />
            </div>

            <div className="col-md-6">
              <input type="number" className="form-control mb-3" name="area" placeholder="Area (m²)" value={formData.area} onChange={handleChange} required />
            </div>
          </div>

          <input type="text" className="form-control mb-3" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />

          <input type="text" className="form-control mb-3" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />

          <div className="row">
            <div className="col-md-6">
              <input type="number" className="form-control mb-3" name="bedrooms" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleChange} />
            </div>

            <div className="col-md-6">
              <input type="number" className="form-control mb-3" name="bathrooms" placeholder="Bathrooms" value={formData.bathrooms} onChange={handleChange} />
            </div>
          </div>

          <select className="form-control mb-3" name="propertyType" value={formData.propertyType} onChange={handleChange} required>
            <option value="">Select Property Type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Land">Land</option>
            <option value="Commercial">Commercial</option>
          </select>

          <select className="form-control mb-3" name="status" value={formData.status} onChange={handleChange}>
            <option value="Available">Available</option>
            <option value="Pending">Pending</option>
            <option value="Sold">Sold</option>
          </select>

          <input
            type="text"
            className="form-control mb-4"
            name="image"
            placeholder="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
            value={formData.image}
            onChange={handleChange}
          />

          <button type="submit" className="luxury-btn">
            Add Property
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProperty;