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



export function registerUser(data) {
  return axios.post(`${BASE_URL}/user/register`, data);
}

export function loginUser(data) {
  return axios.post(`${BASE_URL}/user/login`, data);
}

export function getAllUsers() {
  return axios.get(`${BASE_URL}/user`,getAuthHeader());
}


export function getUserById(id){
  return axios.get(`${BASE_URL}/user/${id}`, getAuthHeader());
}