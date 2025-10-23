import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css'; // نضيف تنسيقات جميلة هنا

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>عذرًا، الصفحة غير موجودة!</h2>
      <button onClick={() => navigate('/')}>العودة إلى الرئيسية</button>
    </div>
  );
}
