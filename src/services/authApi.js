import API from "./axiosInstance";

export const loginUser = async (data) => {
  const res = await API.post("/login", data);

  // LocalStorage case
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
  }

  return res.data;
};

export const signupUser = (data) => API.post("/signup", data);

export const logoutUser = () => {
  localStorage.removeItem("token");
};
