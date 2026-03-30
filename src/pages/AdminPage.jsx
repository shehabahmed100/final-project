import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { applyProductOverrides, getAdminProducts, deleteProductById } from '../utils/productStorage';
import { fetchRemoteProducts } from '../utils/productApi';

function AdminPage() {
  const { cartItems, getTotalPrice, removeFromCart, updateQuantity } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const remoteProducts = await fetchRemoteProducts();
      setProducts(applyProductOverrides(remoteProducts));
    } catch (err) {
      console.error('Error fetching admin products:', err);
      const localProducts = getAdminProducts();
      if (localProducts.length > 0) {
        setProducts(localProducts);
      } else {
        setError(err.message || 'تعذّر الوصول إلى خدمة المنتجات.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (productId) => {
    if (!window.confirm('هل تريد حذف هذا المنتج من المتجر؟')) {
      return;
    }

    deleteProductById(productId);
    await loadProducts();
  };

  return (
    <div className="page-content container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h1 className="mb-2">لوحة إدارة المتجر</h1>
          <p className="text-muted mb-0">تستطيع إدارة المنتجات ومتابعة السلة، ثم الانتقال إلى صفحة الدفع مباشرة من هنا.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/admin/new" className="btn btn-primary btn-lg">
            إضافة منتج جديد
          </Link>
          <Link to="/checkout" className="btn btn-success btn-lg">
            الانتقال إلى الدفع
          </Link>
        </div>
      </div>

      <div className="row gy-4">
        <div className="col-lg-4">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">ملخص السلة</h5>
              <p className="card-text mb-1">عدد الأصناف في السلة: <strong>{totalCartItems}</strong></p>
              <p className="card-text">إجمالي المبلغ: <strong>${getTotalPrice().toFixed(2)}</strong></p>
              <div className="d-grid gap-2 mt-3">
                <Link to="/cart" className="btn btn-outline-primary">
                  عرض السلة
                </Link>
                <Link to="/checkout" className="btn btn-success">
                  إتمام الطلب
                </Link>
              </div>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">عناصر السلة</h5>
              {cartItems.length === 0 ? (
                <p className="card-text text-muted">لا توجد عناصر في السلة.</p>
              ) : (
                <div className="list-group">
                  {cartItems.map((item) => (
                    <div key={item.id} className="list-group-item p-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <div>
                          <strong>{item.name}</strong>
                          <p className="mb-0 text-muted">${item.price.toFixed(2)} × {item.quantity}</p>
                        </div>
                        <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>
                          إزالة
                        </button>
                      </div>
                      <div className="input-group input-group-sm">
                        <span className="input-group-text">الكمية</span>
                        <input
                          type="number"
                          min="1"
                          className="form-control"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
              <div>
                <h5 className="card-title mb-1">المنتجات الحالية</h5>
                <p className="text-muted mb-0">تعديل المنتجات وحفظ التغيرات محليًا.</p>
              </div>
              <span className="badge bg-secondary py-2 px-3">{products.length} منتج</span>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="d-flex align-items-center">
                  <div className="spinner-border text-primary me-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <span>جاري تحميل منتجات الإدارة...</span>
                </div>
              ) : error ? (
                <div className="alert alert-danger" role="alert">
                  حدث خطأ أثناء جلب المنتجات: {error}
                </div>
              ) : products.length === 0 ? (
                <div className="alert alert-warning" role="alert">
                  لا توجد منتجات متاحة حالياً.
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead>
                      <tr>
                        <th>معرف</th>
                        <th>المنتج</th>
                        <th>السعر</th>
                        <th className="text-end">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id}>
                          <td>{product.id}</td>
                          <td className="d-flex align-items-center">
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="rounded img-thumbnail"
                                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                              />
                            )}
                            <div className="ms-3">
                              <div>{product.name}</div>
                              {product.category && <small className="text-muted">{product.category}</small>}
                            </div>
                          </td>
                          <td>${Number(product.price).toFixed(2)}</td>
                          <td className="text-end">
                            <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline-primary me-2 mb-2 mb-md-0">
                              عرض
                            </Link>
                            <Link to={`/admin/edit/${product.id}`} className="btn btn-sm btn-success me-2 mb-2 mb-md-0">
                              تحرير
                            </Link>
                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}>
                              حذف
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
