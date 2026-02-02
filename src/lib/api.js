const API_BASE = "https://dummyjson.com";

export async function getRandomProducts(limit = 4) {
  const res = await fetch(`${API_BASE}/products`);
  const data = await res.json();

  const shuffled = data.products.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
}

export async function getBestSellers(limit = 4) {
  const res = await fetch(`${API_BASE}/products`);
  const data = await res.json();
  return data.products
    .filter((p) => p.rating >= 4.7)
    .slice(0, limit);
}

export async function getCategoryList() {
  const res = await fetch(`${API_BASE}/products/categories`);
  return res.json();
}

export async function getBrandListByCategory(category) {
  if (!category) return [];
  const res = await fetch(`${API_BASE}/products/category/${category}`);
  const data = await res.json();
  return [...new Set(data.products.map(p => p.brand))];
}

export async function getFilteredProducts({ search = "", category = "", brand = "", maxPrice = "" } = {}) {
  let url = `${API_BASE}/products?limit=100`;

  if (search) {
    url = `${API_BASE}/products/search?q=${search}`;
  } else if (category) {
    url = `${API_BASE}/products/category/${category}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  let productResult = data.products || [];

  if (brand && brand.includes(brand)) {
    productResult = productResult.filter(p => p.brand === brand);
  } else if (brand) {
    productResult = [];
  }

  if (maxPrice) {
    const priceNum = Number(maxPrice);
    if (!isNaN(priceNum)) {
      productResult = productResult.filter(p => p.price <= priceNum);
    }
  }

  return productResult;
}

export async function getProductById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`); 
  const data = await res.json();
  return data;
}