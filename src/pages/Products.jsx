import React, { useEffect, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { productsData } from '../data/dummyData';


const Products = () => {

  const [products, setProducts] = useState(productsData);
  // ✅ STATE 
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  {/* Popup Message */}
  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000); // disappears after 2 sec
  };

  {/* Search filter */}
  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );
  const handleAddProduct = () => {
  const safeImage =
    image && image.startsWith("http")
      ? image
      : "https://picsum.photos/40";

  if (editingProduct) {
    const updated = products.map((p) =>
      p.id === editingProduct.id
        ? {
            ...p,
            name,
            price,
            stock: Number(stock),
            status: stock > 0 ? "In Stock" : "Out of Stock",
            image: safeImage,
          }
        : p
    );

    setProducts(updated);
    setEditingProduct(null);
    showToast("Product updated");
  } else {
    const newProduct = {
      id: Date.now(),
      name,
      price,
      stock: Number(stock),
      status: stock > 0 ? "In Stock" : "Out of Stock",
      image: safeImage,
    };

    setProducts((prev) => [...prev, newProduct]);
    showToast("Product added");
  }

  setName("");
  setPrice("");
  setStock("");
  setImage("");
  setShowModal(false);
};
  const handleDelete = (id) => {
  if (!window.confirm("Delete this product?")) return;

  setProducts((prev) => prev.filter((p) => p.id !== id));
  showToast("Product deleted");
};

  
{/*  EDIT */}
  const handleEdit = (product) => {
    setEditingProduct(product);
    setName(product.name || "");
    setPrice(product.price || "");
    setStock(product.stock || "");
    setImage(product.image || "");
    setShowModal(true);
  };

  useEffect(() => {
    const saved = localStorage.getItem("products");

    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">

      {/* Header */}
      <PageHeader
        title="Products"
        subtitle="Manage your store products"
      />

      {/* Top Bar */}
      <div className="flex justify-between items-center">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border rounded-lg w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={() => {
            setEditingProduct(null); // 🔥 reset edit mode
            setName("");
            setPrice("");
            setStock("");
            setImage("");
            setShowModal(true);
          }}
          className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          + Add Product
        </button>

      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <table className="w-full text-left">

          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="pb-3">Product</th>
              <th className="pb-3">Price</th>
              <th className="pb-3">Stock</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-400">
                  No products found
                </td>
              </tr>
            ) : (filteredProducts.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50 transition duration-150 cursor-pointer">

                <td className="py-3 flex items-center gap-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    onError={(e) => {
                      e.target.src = "https://picsum.photos/40";
                    }}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <span>{p.name}</span>
                </td>

                <td>${p.price}</td>
                <td>{p.stock}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                      ${p.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                      }`}
                  >
                    {p.status}
                  </span>
                </td>

                <td className="space-x-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            )))}
          </tbody>

        </table>
      </div>

      {/* ✅ MODAL MUST BE INSIDE RETURN */}
      {showModal && (
        <div 
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black/30 flex items-center justify-center">

          <div 
             onClick={(e) => e.stopPropagation()}
             className="bg-white p-6 rounded-xl w-[400px] space-y-4">

            <h2 className="text-lg font-semibold">
              {editingProduct ? "Edit Product" : "Add Product"}
            </h2>

            <input
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <input
              type="number"
              min="0"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <input
              type="number"
              min="0"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <input
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleAddProduct}
                disabled={!name || !price || !stock}
                className={`px-3 py-1 rounded text-white
                  ${!name || !price || !stock
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                  }`}
              >
                {editingProduct ? "Update" : "Add"}
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Toast Notification */}
    {toast && (
      <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-lg transition">
        {toast}
      </div>
    )}
    </div>
  )
}

export default Products