import { useEffect, useState } from "react";
import { getProductsApi, Product } from "./api/products/products.api";

function App() {
  const [data, setData] = useState<Product[] | null>(null);

  const getdatafun = async () => {
    try {
      const res = await getProductsApi();
      setData(res);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getdatafun();
  }, []);

  //react query

  return (
    <>
      {data?.map((val, index) => (
        <>
          <h1 key={index}>{val.title}</h1>
          <img className="h-[10rem]" src={val.image} alt="" />
          <h1 className="text-red-500 text-2xl">{val.price}</h1>
        </>
      ))}
    </>
  );
}

export default App;
