import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAdminAuthenticated, login, authError } = useAdminAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (isAdminAuthenticated) {
      navigate('/admin', { replace: true });
    }
  }, [isAdminAuthenticated, navigate]);

  useEffect(() => {
    if (location.state?.signedUp) {
      setSuccessMessage('تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.');
    }
  }, [location.state]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.username.trim() || !form.password) {
      return;
    }

    if (login(form)) {
      navigate('/admin');
    }
  };

  return (
    <div className="page-content container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-4">تسجيل دخول الأدمن</h2>
              <p className="text-muted mb-4">أدخل بيانات الدخول للوصول إلى لوحة الإدارة.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">اسم المستخدم</label>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="admin"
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

                <button type="submit" className="btn btn-primary w-100">
                  تسجيل الدخول
                </button>
              </form>

              <div className="mt-3 text-muted small">
                ليس لديك حساب؟ <Link to="/admin/signup">إنشاء حساب جديد</Link>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;
