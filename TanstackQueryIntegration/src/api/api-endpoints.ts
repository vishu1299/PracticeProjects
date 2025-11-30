export const apiEndpoints = {
  //product api
  products: {
    // ismai jaruri nahi hai ki name get he rakhna hai name kuch bhi ho sakta hai in place of get like in line no 9
    get: "/products", //yai endpoint products get karnai kai liye hai post,push vagara karnai kai liye alag endpoint hoga (vo endpoint backend developer ) for example
    // for post
    post: "/products", //then you have to use this endpoint in post method only
  },
  // user api
  user: {
    profile: "/api/v1/user/profile",
  },
};
