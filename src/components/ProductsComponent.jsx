'use client';
import { useState } from "react";
import Image from "next/image";

const ProductCard = ({ product, onSeeMore, onEdit, onDelete }) => {
  return (
    <div className="card h-100 border-0" style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 2px 12px rgba(94,159,209,0.08)" }}>
      <div style={{ position: "relative", width: "100%", height: "160px", backgroundColor: "#f0f6fb" }}>
        <Image src={product.thumbnail} alt={product.title} fill style={{ objectFit: "contain", padding: "14px" }} />
        <span style={{ position: "absolute", top: "10px", left: "10px", backgroundColor: "#dbeafe", color: "#1e40af", fontSize: "0.68rem", fontWeight: "600", padding: "3px 10px", borderRadius: "20px" }}>
          {product.category}
        </span>
      </div>

      <div className="card-body d-flex flex-column p-3" style={{ gap: "8px" }}>
        <h6 className="fw-bold mb-0" style={{ color: "#1e3a8a", fontSize: "0.85rem", lineHeight: "1.4", minHeight: "38px" }}>
          {product.title.length > 50 ? product.title.substring(0, 50) + "..." : product.title}
        </h6>
        <p className="fw-bold mb-0" style={{ color: "#5E9FD1", fontSize: "1.1rem" }}>${product.price}</p>

        <div className="d-flex gap-2 mt-auto">
          <button className="btn btn-sm flex-grow-1"
            style={{ backgroundColor: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0", borderRadius: "8px", fontSize: "0.75rem", fontWeight: "600" }}
            onClick={() => onSeeMore(product)}>
            👁️ See More
          </button>
          <button className="btn btn-sm flex-grow-1"
            style={{ backgroundColor: "#fffbeb", color: "#92400e", border: "1px solid #fde68a", borderRadius: "8px", fontSize: "0.75rem", fontWeight: "600" }}
            onClick={() => onEdit(product)}>
            ✏️ Edit
          </button>
          <button className="btn btn-sm flex-grow-1"
            style={{ backgroundColor: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca", borderRadius: "8px", fontSize: "0.75rem", fontWeight: "600" }}
            onClick={() => onDelete(product.id)}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const SeeMoreModal = ({ product, onClose }) => {
  if (!product) return null;
  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "2rem", width: "90%", maxWidth: "500px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold m-0" style={{ color: "#1e3a8a" }}>👁️ Product Details</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>
        <div style={{ position: "relative", width: "100%", height: "200px" }}>
          <Image src={product.thumbnail} alt={product.title} fill style={{ objectFit: "contain", borderRadius: "12px", backgroundColor: "#f0f6fb" }} />
        </div>
        <h5 className="fw-bold mt-3">{product.title}</h5>
        <span className="badge mb-2" style={{ backgroundColor: "#dbeafe", color: "#1e40af" }}>{product.category}</span>
        <p className="text-muted mt-2" style={{ fontSize: "0.9rem" }}>{product.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span style={{ fontSize: "1.5rem", fontWeight: "800", color: "#5E9FD1" }}>${product.price}</span>
          <span className="badge bg-warning text-dark">⭐ {product.rating}</span>
          <span className="badge bg-success">Stock: {product.stock}</span>
        </div>
        <button className="btn w-100 mt-3 fw-semibold" style={{ backgroundColor: "#5E9FD1", color: "#fff", border: "none", borderRadius: "10px" }} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const EditModal = ({ product, onClose, onSave }) => {
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(product.price);

  if (!product) return null;
  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "2rem", width: "90%", maxWidth: "450px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold m-0" style={{ color: "#1e3a8a" }}>✏️ Edit Product</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold" style={{ color: "#1e3a8a", fontSize: "0.85rem" }}>Title</label>
          <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)}
            style={{ borderRadius: "8px", borderColor: "#c8dff0", fontSize: "0.9rem" }} />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold" style={{ color: "#1e3a8a", fontSize: "0.85rem" }}>Price</label>
          <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)}
            style={{ borderRadius: "8px", borderColor: "#c8dff0", fontSize: "0.9rem" }} />
        </div>

        <div className="d-flex gap-2">
          <button className="btn w-50 fw-semibold"
            style={{ backgroundColor: "#5E9FD1", color: "#fff", border: "none", borderRadius: "10px" }}
            onClick={() => { onSave(product.id, { title, price: parseFloat(price) }); onClose(); }}>
            💾 Save
          </button>
          <button className="btn w-50 fw-semibold"
            style={{ backgroundColor: "#f3f4f6", color: "#374151", border: "none", borderRadius: "10px" }}
            onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ProductsComponent({ products: initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [startIndex, setStartIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [seeMoreProduct, setSeeMoreProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  const cardsPerPage = 3;
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filteredProducts = selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory);

  const visibleProducts = [];
  for (let i = 0; i < Math.min(cardsPerPage, filteredProducts.length); i++) {
    visibleProducts.push(filteredProducts[(startIndex + i) % filteredProducts.length]);
  }

  const next = () => setStartIndex(prev => (prev + 1) % filteredProducts.length);
  const prev = () => setStartIndex(prev => (prev - 1 + filteredProducts.length) % filteredProducts.length);

  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setStartIndex(0);
  };

  const handleEdit = (id, updated) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  return (
    <div className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2 px-3">
        <h2 className="fw-bold m-0" style={{ color: "#1e3a8a", fontSize: "1.4rem" }}>Products 🛍️</h2>
        <select className="form-select form-select-sm"
          style={{ borderRadius: "8px", borderColor: "#c8dff0", fontSize: "0.82rem", height: "32px", width: "auto" }}
          value={selectedCategory}
          onChange={(e) => { setSelectedCategory(e.target.value); setStartIndex(0); }}>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="d-flex align-items-center gap-3 px-2">
        <button onClick={prev} className="btn flex-shrink-0"
          style={{ backgroundColor: "#5E9FD1", color: "#fff", borderRadius: "50%", width: "38px", height: "38px", padding: 0, fontSize: "1.1rem", border: "none" }}>‹</button>

        <div className="row g-3 flex-grow-1">
          {visibleProducts.map(product => (
            <div className="col-md-4" key={product.id}>
              <ProductCard
                product={product}
                onSeeMore={setSeeMoreProduct}
                onEdit={setEditProduct}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>

        <button onClick={next} className="btn flex-shrink-0"
          style={{ backgroundColor: "#5E9FD1", color: "#fff", borderRadius: "50%", width: "38px", height: "38px", padding: 0, fontSize: "1.1rem", border: "none" }}>›</button>
      </div>

      <SeeMoreModal product={seeMoreProduct} onClose={() => setSeeMoreProduct(null)} />
      {editProduct && <EditModal product={editProduct} onClose={() => setEditProduct(null)} onSave={handleEdit} />}
    </div>
  );
}