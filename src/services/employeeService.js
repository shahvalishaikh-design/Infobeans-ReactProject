
import axios from "axios";

const API_URL = "https://dummyjson.com/users";

export const getEmployees = async () =>{
    const empData = await axios.get(API_URL);
    return empData.data.users;
};