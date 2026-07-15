import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts, getProductsByCategory, searchProducts, searchStoreProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("product");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async (keyword = "", type = "product") => {
    try {
      setLoading(true);
      setError("");
      const data = keyword.trim()
        ? type === "store"
          ? await searchStoreProducts(keyword.trim())
          : await searchProducts(keyword.trim())
        : await getProducts();
      setProducts(data.products || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  const handleProductSearch = async (event) => {
    event.preventDefault();
    await loadProducts(searchTerm, searchType);
  };

  const handleCategoryChange = async (event) => {
    const categoryId = event.target.value;
    setSelectedCategory(categoryId);

    try {
      setLoading(true);
      setError("");
      const data = categoryId
        ? await getProductsByCategory(categoryId)
        : await (searchTerm.trim()
          ? searchType === "store"
            ? searchStoreProducts(searchTerm.trim())
            : searchProducts(searchTerm.trim())
          : getProducts());
      setProducts(data.products || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to filter products.");
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data.categories || []);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesCategory = !selectedCategory || product.category?._id === selectedCategory || product.category === selectedCategory;
      const matchesSearch = !query || [product.productName, product.description, product.category?.categoryName, product.store?.storeName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result = [...result].sort((a, b) => a.productName.localeCompare(b.productName));
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  if (loading) {
    return <LoadingState message="Loading products..." />;
  }

  return (
    <section className="min-h-screen bg-transparent py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8 lg:flex lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Products</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">All products</h1>
            <p className="mt-2 text-slate-500">Browse what local sellers have to offer in one polished catalog.</p>
          </div>

          <div className="mt-4 flex w-full flex-col gap-3 sm:flex-row lg:mt-0 lg:max-w-3xl">
            <form onSubmit={handleProductSearch} className="flex flex-1 gap-2">
              <select
                value={searchType}
                onChange={(event) => setSearchType(event.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
                aria-label="Search type"
              >
                <option value="product">Products</option>
                <option value="store">Stores</option>
              </select>
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={searchType === "store" ? "Search stores" : "Search products"}
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
              />
              <button type="submit" className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                Search
              </button>
            </form>
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.categoryName}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
              aria-label="Sort products"
            >
              <option value="">Sort by (Default)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Product Name: A-Z</option>
            </select>
          </div>
        </div>

        {error ? (
          <EmptyState title="Products unavailable" description={error} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState title="No products found" description="Check back soon for new listings from local vendors." />
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
