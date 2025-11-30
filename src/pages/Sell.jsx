import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Sell() {
  const [user, setUser] = useState(null);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("You must login first!");
      navigate("/login");
      return;
    }
    setUser(user);
  };

  // ⭐ REGEX
  const nameRegex = /^[A-Za-z0-9 ]{3,}$/;
  const priceRegex = /^[1-9]\d*$/;
  const allowedExtensions = ["jpg", "jpeg", "png", "webp"];

  // ⭐ LIVE VALIDATION
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    if (name === "title") {
      if (!value) newErrors.title = "Product name is required";
      else if (!nameRegex.test(value))
        newErrors.title = "Enter a valid product name (min 3 chars)";
      else delete newErrors.title;
    }

    if (name === "price") {
      if (!value) newErrors.price = "Price is required";
      else if (!priceRegex.test(value))
        newErrors.price = "Enter a valid positive price";
      else delete newErrors.price;
    }

    if (name === "image") {
      if (!value) newErrors.image = "Image is required";
      else {
        const ext = value.name.split(".").pop().toLowerCase();
        if (!allowedExtensions.includes(ext)) {
          newErrors.image = "Only JPG, JPEG, PNG, WEBP allowed";
        } else {
          delete newErrors.image;
        }
      }
    }

    setErrors(newErrors);
  };

  const handleSubmit = async () => {
    // final validation
    if (Object.keys(errors).length > 0) {
      alert("Fix the highlighted errors before submitting.");
      return;
    }

    if (!title || !price || !imageFile) {
      alert("Please fill all fields.");
      return;
    }

    // Upload image
    const imageName = `product_${Date.now()}_${imageFile.name}`;

    const { error: imageError } = await supabase
      .storage
      .from("product-images")
      .upload(imageName, imageFile);

    if (imageError) {
      alert(imageError.message);
      return;
    }

    const { data: urlData } = supabase
      .storage
      .from("product-images")
      .getPublicUrl(imageName);

    const image_url = urlData.publicUrl;

    const { error: dbError } = await supabase.from("products").insert([
      {
        user_id: user.id,
        title,
        price,
        image_url,
      },
    ]);

    if (dbError) {
      alert(dbError.message);
      return;
    }

    alert("Product added successfully!");
    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5 mb-5">
        <h2 className="fw-bold mb-4 text-center">Sell a Product</h2>

        <div
          className="card shadow p-4 mx-auto"
          style={{ maxWidth: "600px", borderRadius: "12px" }}
        >
          {/* TITLE */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Name</label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                errors.title ? "is-invalid" : ""
              }`}
              placeholder="Enter product name"
              onChange={(e) => {
                setTitle(e.target.value);
                validateField("title", e.target.value);
              }}
            />
            {errors.title && (
              <div className="text-danger mt-1 small">{errors.title}</div>
            )}
          </div>

          {/* PRICE */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Price (₹)</label>
            <input
              type="number"
              className={`form-control form-control-lg ${
                errors.price ? "is-invalid" : ""
              }`}
              placeholder="Enter price"
              onChange={(e) => {
                setPrice(e.target.value);
                validateField("price", e.target.value);
              }}
            />
            {errors.price && (
              <div className="text-danger mt-1 small">{errors.price}</div>
            )}
          </div>

          {/* IMAGE */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Upload Image</label>
            <input
              type="file"
              className={`form-control form-control-lg ${
                errors.image ? "is-invalid" : ""
              }`}
              onChange={(e) => {
                setImageFile(e.target.files[0]);
                validateField("image", e.target.files[0]);
              }}
            />
            {errors.image && (
              <div className="text-danger mt-1 small">{errors.image}</div>
            )}
            <small className="text-muted">
              Allowed: JPG, JPEG, PNG, WEBP
            </small>
          </div>

          {/* BUTTON */}
          <button
            className="btn btn-success btn-lg w-100 mt-3"
            onClick={handleSubmit}
          >
            Add Product
          </button>
        </div>
      </div>
    </>
  );
}
