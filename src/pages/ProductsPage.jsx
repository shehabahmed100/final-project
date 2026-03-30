import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { applyProductOverrides, getAdminProducts } from '../utils/productStorage';
import { fetchRemoteProducts } from '../utils/productApi';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // لإدارة الأخطاء

  useEffect(() => {
    fetchRemoteProducts()
      .then((data) => {
        setProducts(applyProductOverrides(data));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        const localProducts = getAdminProducts();
        if (localProducts.length > 0) {
          setProducts(localProducts);
          setLoading(false);
        } else {
          setError(err.message); // تخزين رسالة الخطأ
          setLoading(false);
        }
      });
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="ms-3 fs-5">جاري تحميل كنوزنا الإبداعية...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center mx-auto mt-5" style={{ maxWidth: '600px' }}>
        <p className="fs-5">حدث خطأ: {error}</p>
        <p>الرجاء التأكد من اتصال الانترنت. سيتم عرض المنتجات المحفوظة محليًا إذا كانت موجودة.</p>
      </div>
    );
  }

  if (products.length === 0 && !loading) {
    return (
      <div className="alert alert-warning text-center mx-auto mt-5" style={{ maxWidth: '600px' }}>
        <p className="fs-5">يا للأسف! لا توجد منتجات عرضها حاليًا.</p>
      </div>
    );
  }

  return (
    <div className="products-page-wrapper">
      {/* Hero Section لصفحة المنتجات */}
      <section className="product-hero-section py-5 text-center text-white"
               style={{ background: 'linear-gradient(45deg, var(--secondary-color), var(--primary-color))', marginBottom: '3rem' }}>
        <h1 className="display-3 fw-bold mb-3">عالم من الإلهام</h1>
        <p className="lead fs-4">استكشف مجموعتنا الفريدة التي تتحدى المألوف.</p>
      </section>

      <div className="container">
        <div className="row">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;