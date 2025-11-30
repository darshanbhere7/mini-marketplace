import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import Navbar from "../components/Navbar";
import "./home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    let { data, error } = await supabase
      .from("products")
      .select(`
        id,
        title,
        price,
        image_url,
        created_at,
        user_id,
        profiles:profiles!products_profiles_fkey (
          name,
          phone
        )
      `)
      .order("id", { ascending: false });

    if (error) {
      console.log("Error:", error);
      return;
    }

    setProducts(data);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="fw-bold mb-4">All Products</h2>

        <div className="row">
          {products.map((p) => (
            <div className="col-md-4 mb-4" key={p.id}>
              <div
                className="card product-card shadow-sm"
                onClick={() => setSelected(p)}
              >
                <img
                  src={p.image_url}
                  className="card-img-top product-img"
                  alt=""
                />
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text text-primary fw-semibold">
                    ₹ {p.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="custom-modal-backdrop">
          <div className="custom-modal">
            <button className="close-btn" onClick={() => setSelected(null)}>
              ✕
            </button>

            <h3 className="fw-bold">{selected.title}</h3>

            <img src={selected.image_url} alt="" className="modal-img" />

            <p className="price-text">
              <strong>Price:</strong>{" "}
              <span className="text-primary fw-bold">₹ {selected.price}</span>
            </p>

            <hr />

            <h5 className="fw-bold">Seller Information</h5>
            <p>
              <strong>Name:</strong> {selected.profiles?.name || "NA"}
            </p>
            <p>
              <strong>Phone:</strong> {selected.profiles?.phone || "NA"}
            </p>

            <button
              className="btn btn-secondary mt-3"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
