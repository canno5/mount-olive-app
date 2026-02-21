import { useEffect, useState } from "react";
import { getProduct } from "../api/serverapi";

// export const useFetch = (page, limit) => {
export const useFetch = () => {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    const getProductApi = async () => {
    const res = await  getProduct(1,50);
    // const res = await  getProduct(1,9);
    // const res = await  getProduct(page,limit);
    setProduct(res.data.msg);
    // console.log(res);
      // const res = await fetch("http://localhost:5173/src/api/products.json");
      // const res = await fetch("/src/api/products.json");
      // const res = await fetch("/src/api/products.json");
      // if (res.ok) {
      //   const data = await res.json();
      //   setProduct(data)
      // }
    }
    getProductApi();
  }, []);
  return product;
}