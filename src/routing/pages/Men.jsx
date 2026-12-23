import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

const Men = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://dummyjson.com/products/category/mens-shirts",
        );
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <h1>MENS</h1>
      <div className="flex">
        {products.map((product) => {
          return (
            <Link to={String(product.id)}>
              <ProductCard key={product.id} data={product} />
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default Men;
