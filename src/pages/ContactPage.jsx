import React, { useState } from 'react';

function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      return;
    }
    setSent(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-content container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm p-4">
            <h1 className="text-center mb-3">تواصل معنا</h1>
            <p className="text-center text-muted mb-4">
              لأي استفسارات أو اقتراحات، نحن هنا لمساعدتك.
            </p>

            {sent && (
              <div className="alert alert-success" role="alert">
                شكراً لك! تم إرسال طلبك بنجاح. سنعاود الاتصال بك قريباً.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">الاسم</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">الرسالة</label>
                <textarea
                  className="form-control"
                  name="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;