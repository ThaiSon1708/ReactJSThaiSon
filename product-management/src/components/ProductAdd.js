import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductAdd() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.title || !product.price) {
        alert("Vui lòng nhập đủ thông tin!");
        return;
    }
    await axios.post("http://localhost:3001/products", product);
    alert("Thêm sản phẩm thành công!");
    navigate("/");
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h3 className="text-center text-primary mb-4">Thêm sản phẩm mới</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Tên sản phẩm</label>
            <input
              type="text"
              className="form-control"
              name="title"
              placeholder="Ví dụ: iPhone 15 Pro Max"
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Giá</label>
            <div className="input-group">
                <input
                type="number"
                className="form-control"
                name="price"
                onChange={handleChange}
                />
                <span className="input-group-text">VNĐ</span>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Mô tả</label>
            <textarea
              className="form-control"
              name="description"
              rows="3"
              onChange={handleChange}
            ></textarea>
          </div>
          <div className="d-flex justify-content-end">
            <button
                type="button"
                className="btn btn-secondary me-2"
                onClick={() => navigate("/")}
            >
                Hủy bỏ
            </button>
            <button type="submit" className="btn btn-primary">
                <i className="fa-solid fa-save me-1"></i> Lưu lại
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductAdd;