import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const result = await axios.get("http://localhost:3001/products");
    setProducts(result.data);
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Bạn chắc chắn muốn xoá sản phẩm này?");
    if (confirm) {
      await axios.delete(`http://localhost:3001/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-primary fw-bold mb-0">Danh sách sản phẩm</h3>
        <Link to="/products/add" className="btn btn-success shadow-sm">
          <i className="fa-solid fa-plus me-1"></i> Thêm mới
        </Link>
      </div>
      
      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th className="text-center">#</th>
              <th>Tên sản phẩm</th>
              <th>Mô tả</th>
              <th className="text-end">Giá (VND)</th>
              <th className="text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td className="text-center fw-bold">{index + 1}</td>
                <td>
                  <Link to={`/products/view/${product.id}`} className="text-decoration-none fw-bold">
                    {product.title}
                  </Link>
                </td>
                <td className="text-muted small">{product.description}</td>
                <td className="text-end text-danger fw-bold">
                  {parseInt(product.price).toLocaleString('vi-VN')}
                </td>
                <td className="text-center">
                  <Link
                    to={`/products/edit/${product.id}`}
                    className="btn btn-outline-primary btn-sm me-2"
                    title="Sửa"
                  >
                    <i className="fa-solid fa-pen"></i>
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="btn btn-outline-danger btn-sm"
                    title="Xóa"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductList;