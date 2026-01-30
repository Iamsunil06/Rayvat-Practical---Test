import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchByCategory,
} from "../features/products/productSlice";
import ProductCard from "../components/ProductCard";

const categories = ["smartphones", "laptops", "fragrances", "skincare"];

const Home = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((s) => s.products);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 10, skip: page * 10 }));
  }, [page, dispatch]);

  return (
    <div>
      <h2>Products</h2>

      <div>
        <button onClick={() => dispatch(fetchProducts({ limit: 10, skip: 0 }))}>
          All
        </button>
        {categories.map((c) => (
          <button key={c} onClick={() => dispatch(fetchByCategory(c))}>
            {c}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 10,
        }}
      >
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <button disabled={page === 0} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
};

export default Home;
