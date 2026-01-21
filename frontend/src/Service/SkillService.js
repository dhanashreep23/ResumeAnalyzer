import axios from "axios"; 
import { getToken } from "./TokenService";

const BASE_URL = "http://localhost:8080";

export function getAuthHeader(){
    const token = getToken();
    return {
        headers: {
            "Content-Type": "text/plain",
            Authorization: `Bearer ${token}`
        }
    }
}

export function getSkills() {
  return axios.get(`${BASE_URL}/skill`,getAuthHeader());
}

export function getSkillById(id) {
  return axios.get(`${BASE_URL}/skill/${id}`,getAuthHeader());
}

export function addSkill(name) {
  return axios.post(`${BASE_URL}/skill`, name,getAuthHeader());
}

export function updateSkill(id, name) {
  return axios.put(`${BASE_URL}/skill/${id}`, name,getAuthHeader());
}

export function deleteSkill(id) {
  return axios.delete(`${BASE_URL}/skill/${id}`,getAuthHeader());
}
