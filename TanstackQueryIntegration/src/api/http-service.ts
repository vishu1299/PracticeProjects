import axios from "axios";

export const httpservice = axios.create({
  baseURL: "https://fakestoreapi.com",
});

// base url is always same for entire project(provided by backend developer or can see from postman)

// jasai abb user ki api yai hai 'https://dummyjson.com/users' to iskai liye alag function banaingai matlab jitni bhi alag api hogi kyo ki project mai kafi sari api hoti hai na ? like

// 1.

// export const httpservice = axios.create({
//     baseURL: "'https://dummyjson.com/users'",
//   });
