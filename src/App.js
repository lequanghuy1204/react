import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Home';
import Detail from './Detail';

// Dữ liệu mẫu dùng chung cho cả 2 trang
const products = [
  { id: 1, name: "iPhone 15 Pro", price: "28.000.000", desc: "Chip A17 Pro mạnh mẽ", img: "https://via.placeholder.com/150" },
  { id: 2, name: "MacBook Air M2", price: "25.000.000", desc: "Màn hình Liquid Retina", img: "https://via.placeholder.com/150" },
  { id: 3, name: "iPad Pro M2", price: "22.000.000", desc: "Trải nghiệm iPad đỉnh cao", img: "https://via.placeholder.com/150" },
];

function App() {
  return (
    <Router>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <a className="navbar-brand" href="/">My Tech Store</a>
        </div>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/detail/:id" element={<Detail products={products} />} />
      </Routes>
    </Router>
  );
}

export default App;