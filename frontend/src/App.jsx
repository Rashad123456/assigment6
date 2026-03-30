import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "30px", textAlign: "center" }}>
        Premium Digital Tools
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: "white",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={product.icon}
              alt={product.name}
              style={{ width: "70px", height: "70px", objectFit: "contain" }}
            />

            <h2 style={{ marginTop: "15px", marginBottom: "10px" }}>
              {product.name}
            </h2>

            <p style={{ color: "#6b7280", minHeight: "50px" }}>
              {product.description}
            </p>

            <h3 style={{ marginBottom: "5px" }}>${product.price}</h3>
            <p style={{ color: "#9ca3af" }}>{product.period}</p>

            <p
              style={{
                display: "inline-block",
                backgroundColor: "#f3e8ff",
                color: "#7e22ce",
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "14px",
                marginTop: "10px",
              }}
            >
              {product.tag}
            </p>

            <ul style={{ marginTop: "15px", paddingLeft: "20px", color: "#4b5563" }}>
              {product.features.map((feature, index) => (
                <li key={index} style={{ marginBottom: "6px" }}>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              style={{
                marginTop: "15px",
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "999px",
                backgroundColor: "#7c3aed",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;