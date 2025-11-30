import { apiEndpoints } from "../api-endpoints";
import { httpservice } from "../http-service";

export type user = {
  name: string;
  age: number;
  sirName: string;
};

export async function getUserApi(): Promise<user[]> {
  const response = await httpservice.get(apiEndpoints.user.profile);
  return response.data;
}
