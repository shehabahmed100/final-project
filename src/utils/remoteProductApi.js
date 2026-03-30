const BASE_URL = 'http://localhost/ecommerce_backend/products.php';

const normalizeRemoteProduct = (product) => ({
  id: String(product.id),
  name: product.title ?? product.name ?? 'Unnamed product',
  description: product.description ?? '',
  price: Number(product.price ?? 0),
  image: Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image ?? product.thumbnail ?? '',
  category: product.category?.name ?? product.category ?? '',
});

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Remote API error: ${response.status} ${response.statusText} ${errorText}`);
  }
  return response.json();
};

export const fetchRemoteProducts = async () => {
  const response = await fetch(BASE_URL);
  const data = await handleResponse(response);
  return Array.isArray(data) ? data.map(normalizeRemoteProduct) : [];
};

export const fetchRemoteProductById = async (id) => {
  const response = await fetch(`${BASE_URL}?id=${encodeURIComponent(id)}`);
  const data = await handleResponse(response);
  return normalizeRemoteProduct(data);
};

export const submitCart = async (cartItems) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ cart: Array.isArray(cartItems) ? cartItems : [] }),
  });

  const data = await handleResponse(response);
  return data;
};
