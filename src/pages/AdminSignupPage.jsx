import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

function AdminSignupPage() {
  const navigate = useNavigate();
  const { signup, authError } = useAdminAuth();
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.username.trim() || !form.password || !form.confirmPassword) {
      return;
    }

    if (signup(form)) {
      navigate('/admin/login', { state: { signedUp: true } });
    }
  };

  return (
    <div className="page-content container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-4">إنشاء حساب أدمن</h2>
              <p className="text-muted mb-4">قم بإنشاء حساب جديد للوصول إلى لوحة إدارة المتجر.</p>

              {successMessage && (
                <div className="alert alert-success" role="alert">
                  {successMessage}
                </div>
              )}

              {authError && (
                <div className="alert alert-danger" role="alert">
                  {authError}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">اسم المستخدم</label>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="ادخل اسم المستخدم"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">كلمة المرور</label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="••••••••"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">تأكيد كلمة المرور</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="أعد كتابة كلمة المرور"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  إنشاء الحساب
                </button>
              </form>

              <div className="mt-3 text-center">
                <small>
                  لديك حساب بالفعل؟{' '}
                  <Link to="/admin/login">تسجيل الدخول</Link>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSignupPage;
