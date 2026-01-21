import axios from "axios";
import { getToken } from "./TokenService";

export function getAuthHeader(){
    const token = getToken();
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
}
const BASE_URL = "http://localhost:8080";

export function submitFeedback(data,id) {
  return axios.post(`${BASE_URL}/feedback/submit/${id}`, data, getAuthHeader());
}

export function getAllFeedback() {
  return axios.get(`${BASE_URL}/feedback/get`,getAuthHeader());
}
