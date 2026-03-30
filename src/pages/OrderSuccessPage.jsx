import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function OrderSuccessPage() {
  const location = useLocation();
  const orderData = location.state ?? {};
  const { customerName, orderItems = [], total = null } = orderData;

  return (
    <div className="page-content container py-5">
      <div className="text-center mb-5">
        <h1 className="mb-3">تمت عملية الدفع بنجاح</h1>
        <p className="lead">شكرًا لك {customerName || 'عميلنا الكريم'}، تم تأكيد طلبك وسيتم توصيله في أقرب وقت ممكن.</p>
      </div>

      {orderItems.length > 0 ? (
        <div className="card shadow-sm p-4 mb-4">
          <h4 className="mb-4">المنتجات التي تم طلبها</h4>
          <ul className="list-group mb-3">
            {orderItems.map((item) => (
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
            <strong>المجموع الكلي للطلب</strong>
            <span className="fs-5">${total !== null ? Number(total).toFixed(2) : orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</span>
          </div>
        </div>
      ) : (
        <div className="alert alert-info text-center">
          لم يتم العثور على تفاصيل الطلب. يمكنك العودة إلى المنتجات لإضافة منتجات جديدة.
        </div>
      )}

      <div className="card shadow-sm p-4 bg-light">
        <h4 className="mb-3">ماذا يحدث الآن؟</h4>
        <ul className="list-unstyled mb-0">
          <li className="mb-2">• سنقوم بتحضير طلبك وإرساله إلى شريك التوصيل.</li>
          <li className="mb-2">• ستصلك رسالة تأكيد إضافية عند بدء الشحن.</li>
          <li className="mb-2">• يمكنك تتبع حالته من صفحة حسابك أو من خلال رابط التتبع في الرسائل القادمة.</li>
        </ul>
      </div>

      <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
        <Link to="/products" className="btn btn-primary">
          العودة للمتجر
        </Link>
        <Link to="/" className="btn btn-outline-secondary">
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
