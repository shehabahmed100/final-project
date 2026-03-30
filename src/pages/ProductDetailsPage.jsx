import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useCart } from '../context/CartContext'; // استيراد useCart
import { getSavedProductById, isProductDeleted, mergeApiProduct } from '../utils/productStorage';
import { fetchRemoteProductById } from '../utils/productApi';

function ProductDetailsPage() {
  const { id } = useParams(); // لجلب معرف المنتج من URL
  const navigate = useNavigate(); // للانتقال بين الصفحات
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) {
      setError('لم يتم تحديد المنتج.');
      setLoading(false);
      return;
    }

    const localProduct = getSavedProductById(id);
    if (localProduct) {
      setProduct(localProduct);
      setLoading(false);
      return;
    }

    if (isProductDeleted(id)) {
      setError('هذا المنتج غير موجود أو تم حذفه.');
      setLoading(false);
      return;
    }

    fetchRemoteProductById(id)
      .then((data) => {
        setProduct(mergeApiProduct(data));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product details:', err);
        setError('حدث خطأ في الشبكة أو معالجة البيانات: ' + err.message);
        setLoading(false);
      });
  }, [id]); // إعادة جلب البيانات عند تغيير الـ ID في URL

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading product details...</span>
        </div>
        <p className="ms-3 fs-5">جاري تحميل تفاصيل المنتج...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center mx-auto mt-5" style={{ maxWidth: '700px' }}>
        <p className="fs-5">حدث خطأ: {error}</p>
        <button onClick={() => navigate('/products')} className="btn btn-primary mt-3">العودة للمنتجات</button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="alert alert-warning text-center mx-auto mt-5" style={{ maxWidth: '700px' }}>
        <p className="fs-5">المنتج المطلوب غير موجود.</p>
        <button onClick={() => navigate('/products')} className="btn btn-primary mt-3">العودة للمنتجات</button>
      </div>
    );
  }

  return (
    <div className="product-details-page-wrapper py-5" style={{ background: 'linear-gradient(135deg, var(--background-light), #ffffff)' }}>
      <div className="container my-5">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-md-6 text-center">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded shadow-lg product-detail-image"
              style={{ maxHeight: '520px', width: '100%', objectFit: 'contain', backgroundColor: '#ffffff', padding: '1rem', border: '5px solid var(--accent-color)' }}
            />
          </div>
          <div className="col-md-6">
            <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--primary-color)' }}>{product.name}</h1>
            <p className="lead fs-4 text-secondary">{product.description}</p>
            <p className="fs-2 fw-bold mb-4" style={{ color: 'var(--success-color, #28a745)' }}>
              السعر: ${product.price.toFixed(2)}
            </p>
            <button
              className="btn btn-lg fw-bold product-details-add-to-cart-btn"
              style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)', color: 'var(--text-dark)' }}
              onClick={() => {
                addToCart(product);
                alert(`تم إضافة ${product.name} إلى السلة!`);
              }}
            >
              أضف إلى عربة الإبداع الآن!
            </button>
            <button onClick={() => navigate(-1)} className="btn btn-outline-secondary ms-3 mt-3 mt-md-0">
              العودة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;