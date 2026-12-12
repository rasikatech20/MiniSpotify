import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

//what to do before sending a request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

//what to do after gettign a response
api.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/"; //if token got expired we are re-directign teh suer to login again
        }

        return Promise.reject(error);
    }
);
export default api;