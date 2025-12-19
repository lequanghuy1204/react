import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ products }) => {
  return (
    <div className="container">
      <h2 className="mb-4">Danh sách sản phẩm</h2>
      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img src={product.img} className="card-img-top" alt={product.name} />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-danger fw-bold">{product.price} VNĐ</p>
                <Link to={`/detail/${product.id}`} className="btn btn-primary">
                  Xem chi tiết
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;