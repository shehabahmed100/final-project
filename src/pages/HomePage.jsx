import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="homepage-hero p-5 text-center text-white" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))' }}>
        <div className="container py-5">
          <h1 className="display-4 fw-bold">أهلاً بك في عالم المنتجات غير التقليدية!</h1>
          <p className="lead mt-3 mb-4">اكتشف ما يفوق توقعاتك ويجعل حياتك أكثر إثارة.</p>
          <button
            className="btn btn-lg fw-bold"
            style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)', color: 'var(--text-dark)' }}
            onClick={() => navigate('/products')}
          >
            دخول المتجر
          </button>
        </div>
      </section>

      <section className="container py-5">
        <div className="row gy-4">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm p-4">
              <h2>لماذا تختارنا؟</h2>
              <p>منتجاتنا تم اختيارها بعناية لتمنحك تجربة مختلفة، سواء كنت تبحث عن الهدايا أو ديكور المنزل أو أدوات ممتعة.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 shadow-sm p-4">
              <h2>أفضل الصفقات اليوم</h2>
              <p>تصفح تشكيلتنا المختارة من المنتجات المميزة والعروض الحصرية. كل شيء موجود هنا ليجعلك تشتري بثقة.</p>
            </div>
          </div>
        </div>

        <div className="row gy-4 mt-4">
          <div className="col-md-4">
            <div className="text-center p-4 border rounded shadow-sm h-100">
              <h3>تصميم فريد</h3>
              <p>منتجات بتصاميم مبتكرة تناسب كل الأذواق.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="text-center p-4 border rounded shadow-sm h-100">
              <h3>خدمة سريعة</h3>
              <p>استجابة سريعة ودعم مستمر لحظة بلحظة.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="text-center p-4 border rounded shadow-sm h-100">
              <h3>دفع آمن</h3>
              <p>طرق دفع بسيطة ومضمونة لحماية معلوماتك الشخصية.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;