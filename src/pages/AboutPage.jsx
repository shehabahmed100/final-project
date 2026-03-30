import React from 'react';

function AboutPage() {
  return (
    <div className="page-content container py-5">
      <div className="card shadow-sm p-4">
        <h1 className="text-center mb-3">عن all for you</h1>
        <p className="lead text-center text-muted mb-4">
          all for you يجمع أفضل المنتجات المميزة والممتعة في مكان واحد، لكي تجد ما يميزك ويثير إعجابك.
        </p>
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <h5>منتجات مميزة</h5>
            <p>نماذج فريدة من الألعاب والإكسسوارات والهدايا.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>تجربة سهلة</h5>
            <p>واجهة بسيطة وسهلة تساعدك على العثور على ما تريد بسرعة.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>دعم دائم</h5>
            <p>فريقنا متواجد للرد على استفساراتك وتحسين تجربة التسوق.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;