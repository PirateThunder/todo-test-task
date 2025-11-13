import axios from "axios"

class AuthApi {
    BACKEND_URL = import.meta.env.BACKEND_URL || "http://localhost:8000";
    
    async login(login: string, password: string) {
        const res = await axios.post(`${this.BACKEND_URL}/auth/login`, {login, password});
        return res
    }
}

const authApi = new AuthApi();
export { authApi }