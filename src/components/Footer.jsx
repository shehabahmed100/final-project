import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p>&copy; 2026 all for you. جميع الحقوق محفوظة.</p>
        <p>
      final project 
          <a href="#" className="text-white mx-1">
            سياسة الخصوصية
          </a>
          |
          <a href="#" className="text-white mx-1">
            شروط الاستخدام
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;