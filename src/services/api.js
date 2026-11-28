import axios from "axios";
const api = axios.create({
 baseURL: "https://library-backend-ri8d.onrender.com"
});
export default api;