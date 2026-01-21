import axios from "axios";
import { getToken } from "./TokenService";

const BASE_URL = "http://localhost:8080";

export function getAuthHeader(){
    const token = getToken();
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
}

export function uploadResume(file, userId) {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${BASE_URL}/resume/${userId}`, formData,getAuthHeader());
}
