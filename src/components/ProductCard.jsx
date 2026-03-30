import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'; // استيراد Link
import { useCart } from '../context/CartContext'; // استيراد useCart
// ...
function ProductCard({ product }) {
  const cardRef = useRef(null);
  const { addToCart } = useCart(); 
  useEffect(() => {
    if (cardRef.current) {
      const randomRotation = Math.random() * 6 - 3;
      cardRef.current.style.setProperty('--random-rotation', `${randomRotation}deg`);
    }
  }, []);

  return (
    <div className="col-md-4 mb-5">
      {/* استخدام Link لجعل البطاقة قابلة للنقر */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div
          ref={cardRef}
          className="card h-100 product-card-creative rounded-lg"
        >
          <div className="product-card-image-wrapper">
            <img
              src={product.image}
              className="card-img-top product-card-img"
              alt={product.name}
            />
          </div>
          <div className="card-body d-flex flex-column justify-content-between p-4">
            <div>
              <h5 className="card-title mb-2">{product.name}</h5>
              <p className="card-text text-secondary">{product.description}</p>
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <p className="card-text mb-0 fs-5 fw-bold">
                السعر: <span className="text-success">${product.price.toFixed(2)}</span>
              </p>
              {/* يمكننا وضع زر "أضف إلى السلة" هنا كزر منفصل لا يؤدي إلى صفحة المنتج */}
              {/* أو جعله جزءًا من صفحة التفاصيل */}
           <button
  className="btn btn-lg fw-bold product-details-add-to-cart-btn"
  style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)', color: 'var(--text-dark)' }}
  onClick={() => {
    addToCart(product); // إضافة المنتج للسلة
    alert(`تم إضافة ${product.name} إلى السلة من صفحة التفاصيل!`); // رسالة تأكيد
  }}
>
  أضف إلى عربة الإبداع الآن!
</button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;