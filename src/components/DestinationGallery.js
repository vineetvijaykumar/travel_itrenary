export default function DestinationGallery({ destinations }) {
    if (!destinations || destinations.length === 0)
      return <p>No destinations found.</p>;
  
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {destinations.map((dest) => (
          <div key={dest.id} style={{ width: "150px" }}>
            <img
              src={dest.image}
              alt={dest.description}
              style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h4>{dest.description}</h4>
          </div>
        ))}
      </div>
    );
  }
  