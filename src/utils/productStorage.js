const STORAGE_KEY = 'adminProducts';

const safeParse = (value) => {
  try {
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Failed to parse admin product storage', error);
    return [];
  }
};

const normalizeId = (id) => String(id);

const readStorage = () => safeParse(localStorage.getItem(STORAGE_KEY));
const writeStorage = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const getSavedProducts = () => {
  return readStorage().filter((item) => item && typeof item === 'object');
};

export const getAdminProducts = () => {
  return getSavedProducts().filter((item) => !item._deleted);
};

export const isProductDeleted = (id) => {
  const key = normalizeId(id);
  const saved = readStorage().find((item) => normalizeId(item.id) === key);
  return !!saved?._deleted;
};

export const getSavedProductById = (id) => {
  const key = normalizeId(id);
  const saved = getSavedProducts().find((item) => normalizeId(item.id) === key);
  return saved && !saved._deleted ? saved : null;
};

export const applyProductOverrides = (apiProducts) => {
  const savedMap = new Map();
  getSavedProducts().forEach((item) => {
    savedMap.set(normalizeId(item.id), item);
  });

  const merged = apiProducts.reduce((acc, apiProduct) => {
    const key = normalizeId(apiProduct.id);
    const savedItem = savedMap.get(key);

    if (savedItem) {
      if (savedItem._deleted) {
        savedMap.delete(key);
        return acc;
      }
      acc.push({ ...apiProduct, ...savedItem });
      savedMap.delete(key);
      return acc;
    }

    acc.push(apiProduct);
    return acc;
  }, []);

  for (const savedItem of savedMap.values()) {
    if (!savedItem._deleted) {
      merged.push(savedItem);
    }
  }

  return merged;
};

export const addProduct = (product) => {
  const existing = getSavedProducts();
  const newProduct = {
    ...product,
    id: Date.now().toString(),
    _local: true,
  };
  writeStorage([...existing, newProduct]);
  return newProduct;
};

export const updateProduct = (product) => {
  const saved = getSavedProducts();
  const key = normalizeId(product.id);
  const existingIndex = saved.findIndex((item) => normalizeId(item.id) === key);

  if (existingIndex >= 0) {
    saved[existingIndex] = { ...saved[existingIndex], ...product };
  } else {
    saved.push({ ...product, _local: true });
  }

  writeStorage(saved);
  return product;
};

export const deleteProductById = (id) => {
  const saved = getSavedProducts();
  const key = normalizeId(id);
  const existingIndex = saved.findIndex((item) => normalizeId(item.id) === key);

  if (existingIndex >= 0) {
    const existing = saved[existingIndex];
    if (existing._local) {
      saved.splice(existingIndex, 1);
      writeStorage(saved);
      return;
    }
  }

  const updated = saved.filter((item) => normalizeId(item.id) !== key);
  updated.push({ id, _deleted: true });
  writeStorage(updated);
};

export const mergeApiProduct = (apiProduct) => {
  if (!apiProduct) return null;
  const saved = getSavedProductById(apiProduct.id);
  return saved ? { ...apiProduct, ...saved } : apiProduct;
};
