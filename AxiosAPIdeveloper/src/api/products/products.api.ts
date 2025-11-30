import { apiEndpoints } from "../api-endpoints";
import { httpservice } from "../http-service";

export type Product = {
  title: string;
  price: string;
  description: string;
  image: string;
};

export async function getProductsApi(): Promise<Product[]> {
  const response = await httpservice.get(apiEndpoints.products.get);
  return response.data;
}
