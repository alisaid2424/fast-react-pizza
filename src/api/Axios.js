import axios from "axios";

const Axios = axios.create({
    baseURL: "https://react-fast-pizza-api.onrender.com/api"
})

export default Axios;
