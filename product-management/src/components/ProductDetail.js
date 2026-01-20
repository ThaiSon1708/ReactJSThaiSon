import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="card">
      <div className="card-header">Chi tiết sản phẩm</div>
      <div className="card-body">
        <h5 className="card-title">Tên sản phẩm: {product.title}</h5>
        <p className="card-text">Mô tả: {product.description}</p>
        <p className="card-text">Giá: {product.price} VND</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Trở lại
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;