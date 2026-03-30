import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  return (
    <div className="page-content container py-5">
      <h1 className="text-center mb-4">سلة التسوق</h1>
      {cartItems.length === 0 ? (
        <div className="alert alert-warning text-center">
          لا توجد منتجات في سلة التسوق حتى الآن.
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>المنتج</th>
                  <th>الكمية</th>
                  <th>السعر</th>
                  <th>الإجمالي</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        className="form-control form-control-sm"
                        style={{ width: '90px' }}
                        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                      />
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        إزالة
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mt-4">
            <div>
              <h4 className="mb-0">المجموع الكلي: ${getTotalPrice().toFixed(2)}</h4>
            </div>
            <Link to="/checkout" className="btn btn-success btn-lg px-4">
              إتمام الدفع
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;