import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function ProductEdit() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const result = await axios.get(`http://localhost:3001/products/${id}`);
    setProduct(result.data);
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3001/products/${id}`, product);
    alert("Cập nhật thành công!");
    navigate("/");
  };

  return (
    <div>
      <h3>Sửa sản phẩm</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Tên sản phẩm</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={product.title}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Giá</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={product.price}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Mô tả</label>
          <textarea
            className="form-control"
            name="description"
            value={product.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Sửa</button>
        <button
            type="button" 
            className="btn btn-secondary ms-2" 
            onClick={() => navigate("/")}
        >
            Trở lại
        </button>
      </form>
    </div>
  );
}

export default ProductEdit;