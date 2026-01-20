import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductAdd from "./components/ProductAdd";
import ProductEdit from "./components/ProductEdit";
import ProductDetail from "./components/ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            <i className="fa-solid fa-store me-2"></i> Quản Lý Sản Phẩm
          </span>
        </div>
      </nav>

      <div className="container">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/products/add" element={<ProductAdd />} />
              <Route path="/products/edit/:id" element={<ProductEdit />} />
              <Route path="/products/view/:id" element={<ProductDetail />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;