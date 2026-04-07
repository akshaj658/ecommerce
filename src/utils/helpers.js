export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCategoryLabel(category) {
  const labels = {
    electronics: "Electronics",
    jewelery: "Jewelry",
    "men's clothing": "Clothing",
    "women's clothing": "Clothing",
  };

  return labels[category] ?? category.replace(/\b\w/g, (char) => char.toUpperCase());
}

export function buildGallery(product) {
  if (product.images?.length) return product.images;
  return [product.image];
}
