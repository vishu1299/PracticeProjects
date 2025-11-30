import { apiEndpoints } from "../api-endpoints";
import { httpservice } from "../http-service";

export type Product = {
  title: string;
  price: string;
  description: string;
  image: string;
  id: number;
};

export async function getProductsApi(): Promise<Product[]> {
  const res = await httpservice.get(apiEndpoints.products.get);
  return res.data;
}

export type Products = {
  title: string;
  id: Date;
  image: string;
};

export async function setProductsApi(data: Products): Promise<Products[]> {
  const res = await httpservice.post(apiEndpoints.products.post, data);
  return res.data;
}

// ismai sabhi files mai sab kuch same he rahega bas jo change hoga vo function kai ander ka httpservice.get(apiEndpoints.products.get);

// httpservice name of file created in api folder (will be same in all api folder like product or user but agar kisi or name sai export kia hai to vai name aaiga yaha httpservice name sai export hua hai (line 2) to yahi use hua hai)

// .get (yai methods api sai data lanai kai liye use hota hai to yai to same he rahega agar (post,putya delete karna hai to get ki jagah jo action karna hai vo use karengai like if want to send something to api then use post method ));

// (apiEndpoints.products.get) this will change based on folder like apiEndpoints jis name sai endpoints import kiye hai vahi use karna hai yai product ka folder hai to hamnai jo endpoint folder mai product ka object banaya tha vahi yaha aaiga like endpoint folder mai product tha uskai under get tha to vo use kia hai (in case user hai to vaha hamnai user kai under profile dala hai to apiEndpoints.user.profile yai use kia hai user folder mai )
