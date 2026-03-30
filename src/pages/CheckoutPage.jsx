import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { submitCart } from '../utils/productApi';

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [orderTotal, setOrderTotal] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setOrderTotal(getTotalPrice());

    try {
      await submitCart(cartItems);
      clearCart();
      navigate('/order-success', {
        state: {
          customerName: form.name,
          orderItems: cartItems,
          total: getTotalPrice(),
        },
      });
    } catch (error) {
      setSubmitError(error.message || 'فشل إرسال الطلب. حاول مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalPrice = orderTotal !== null ? orderTotal : getTotalPrice();

  return (
    <div className="page-content container py-5">
      <div className="text-center mb-5">
        <h1 className="mb-3">صفحة الدفع</h1>
        <p className="text-muted">أكمل بياناتك لتأكيد الطلب. سيتم تفريغ السلة بعد إتمام العملية.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="alert alert-warning text-center">
          لا توجد منتجات في السلة حتى الآن. <Link to="/products">اذهب إلى المتجر</Link> لإضافة منتجات.
        </div>
      ) : (
        <div className="row gy-4">
          <div className="col-lg-7">
            <div className="card shadow-sm p-4">
              <h4 className="mb-4">معلومات العميل</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="أدخل الاسم الكامل"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="example@example.com"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">عنوان الشحن</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="form-control"
                    rows="4"
                    placeholder="أدخل عنوان الشحن"
                  />
                </div>
                {submitError && (
                  <div className="alert alert-danger" role="alert">
                    {submitError}
                  </div>
                )}
                <button type="submit" className="btn btn-success btn-lg w-100" disabled={submitting}>
                  {submitting ? 'جاري إرسال الطلب...' : 'تأكيد الطلب'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card shadow-sm p-4">
              <h4 className="mb-4">ملخص الطلب</h4>
              <ul className="list-group mb-4">
                {cartItems.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{item.name}</strong>
                      <div className="text-muted small">{item.quantity} × ${item.price.toFixed(2)}</div>
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <strong>المجموع الكلي</strong>
                <span className="fs-5">${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-muted mt-3">يمكنك تعديل السلة قبل الدفع من صفحة السلة إذا احتجت.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;
