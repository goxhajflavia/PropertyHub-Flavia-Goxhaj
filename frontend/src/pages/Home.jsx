function Home() {
  return (
    <div className="container text-center mt-5">

      <h1 className="display-3 fw-bold gold-text">
        🏡 PropertyHub
      </h1>

      <p className="lead text-light mt-3">
        Discover Luxury Properties Across Albania
      </p>

      <div className="row mt-5">

        <div className="col-md-4">
          <div className="card luxury-card p-4">
            <h3>🏠 Apartments</h3>
            <p>Modern apartments in prime locations.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card luxury-card p-4">
            <h3>🏡 Villas</h3>
            <p>Luxury villas with stunning views.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card luxury-card p-4">
            <h3>🏢 Commercial</h3>
            <p>Premium business opportunities.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;