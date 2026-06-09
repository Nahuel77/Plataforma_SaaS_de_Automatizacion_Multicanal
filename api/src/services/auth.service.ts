import crypto from "crypto";
import { RegisterDTO } from "../dto/RegisterDTO";

class AuthService {
  async register(dto: RegisterDTO) {
    return; //crear el repo
  }
}

export const authService = new AuthService();
