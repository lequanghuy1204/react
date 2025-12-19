import React from 'react';
import { useParams, Link } from 'react-router-dom';

const Detail = ({ products }) => {
  const { id } = useParams();
  // Tìm sản phẩm có id khớp với id trên thanh địa chỉ
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="container"><h3>Sản phẩm không tồn tại!</h3></div>;

  return (
    <div className="container mt-5">
      <div className="row border p-4 bg-white shadow-sm">
        <div className="col-md-6 text-center">
          <img src={product.img} className="img-fluid rounded" alt={product.name} style={{maxHeight: '400px'}} />
        </div>
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <h3 className="text-danger mt-3">{product.price} VNĐ</h3>
          <p className="mt-4"><strong>Mô tả sản phẩm:</strong></p>
          <p className="text-muted">{product.desc}</p>
          <hr />
          <button className="btn btn-success me-2">Mua ngay</button>
          <Link to="/" className="btn btn-secondary">Quay lại</Link>
        </div>
      </div>
    </div>
  );
};

export default Detail;