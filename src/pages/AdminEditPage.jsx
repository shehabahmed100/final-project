import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  addProduct,
  getSavedProductById,
  mergeApiProduct,
  isProductDeleted,
  updateProduct,
  deleteProductById,
} from '../utils/productStorage';
import { fetchRemoteProductById } from '../utils/productApi';

function AdminEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;
  const savedProduct = !isNew && id ? getSavedProductById(id) : null;
  const deletedProduct = !isNew && id ? isProductDeleted(id) : false;
  const [loading, setLoading] = useState(() => {
    if (isNew) return false;
    if (savedProduct || deletedProduct) return false;
    return true;
  });
  const [error, setError] = useState(() =>
    deletedProduct ? 'هذا المنتج تم حذفه بالفعل من لوحة الإدارة.' : null
  );
  const [product, setProduct] = useState(() =>
    savedProduct
      ? {
          name: savedProduct.name || '',
          description: savedProduct.description || '',
          price: savedProduct.price || '',
          image: savedProduct.image || '',
          category: savedProduct.category || '',
          id: savedProduct.id,
        }
      : {
          name: '',
          description: '',
          price: '',
          image: '',
          category: '',
        }
  );

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProduct((prev) => ({ ...prev, image: reader.result || prev.image }));
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isNew || !id || savedProduct || deletedProduct) {
      return;
    }

    fetchRemoteProductById(id)
      .then((data) => {
        const merged = mergeApiProduct(data);
        setProduct({
          name: merged.name || '',
          description: merged.description || '',
          price: merged.price || '',
          image: merged.image || '',
          category: merged.category || '',
          id: merged.id,
        });
        setLoading(false);
      })
      .catch((fetchError) => {
        console.error('Error loading product for edit:', fetchError);
        setError(fetchError.message);
        setLoading(false);
      });
  }, [id, isNew, savedProduct, deletedProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!product.name.trim() || !product.description.trim() || !product.price || !product.image.trim()) {
      setError('يجب ملء الاسم والوصف والسعر وصورة المنتج.');
      return;
    }

    const prepared = {
      ...product,
      price: Number(product.price),
    };

    if (isNew) {
      addProduct(prepared);
    } else {
      updateProduct(prepared);
    }

    navigate('/admin');
  };

  const handleDelete = () => {
    if (!id) return;

    if (window.confirm('هل تريد حذف هذا المنتج نهائيًا؟')) {
      deleteProductById(id);
      navigate('/admin');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-3">جاري تحميل بيانات المنتج...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content container py-5">
        <div className="alert alert-danger text-center">
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => navigate('/admin')}>
            العودة إلى لوحة الأدمن
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content container py-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="card-title mb-4">{isNew ? 'إضافة منتج جديد' : 'تحرير المنتج'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">اسم المنتج</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={product.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">الوصف</label>
              <textarea
                className="form-control"
                name="description"
                rows="4"
                value={product.description}
                onChange={handleChange}
              />
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label">السعر</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-control"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">تحميل صورة المنتج</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImageUpload}
                />
              </div>
            </div>

            {product.image && (
              <div className="mb-4">
                <label className="form-label">معاينة الصورة</label>
                <div>
                  <img
                    src={product.image}
                    alt="معاينة المنتج"
                    className="img-fluid rounded shadow-sm"
                    style={{ maxHeight: '220px', width: 'auto' }}
                  />
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="form-label">الفئة</label>
              <input
                type="text"
                className="form-control"
                name="category"
                value={product.category}
                onChange={handleChange}
              />
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-success" type="submit">
                حفظ المنتج
              </button>
              <button className="btn btn-outline-secondary" type="button" onClick={() => navigate('/admin')}>
                إلغاء
              </button>
              {!isNew && (
                <button className="btn btn-danger ms-auto" type="button" onClick={handleDelete}>
                  حذف المنتج
                </button>
              )}
            </div>
          </form>

          {!isNew && (
            <div className="mt-4 text-muted">
              <small>سيتم حفظ التغييرات محليًا في المتصفح ويمكن عرضها في صفحات المتجر.</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminEditPage;
