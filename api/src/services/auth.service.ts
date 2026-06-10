import bcrypt from "bcryptjs";
import { AuthRepository } from "../repositories/auth.repository";
import { jwtService } from "./jwt.service";
import { RegisterDTO } from "../validations/auth.schemas";

class AuthService {
  private repository = new AuthRepository();

  async register(dto: RegisterDTO) {
    const existingUser = await this.repository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error("Email already registered");
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    return this.repository.register({
      ...dto,
      password: passwordHash,
    });
  }

  async login(data: { email: string; password: string }) {
    const user = await this.repository.findByEmail(data.email);

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password);

    if (!passwordMatch) {
      throw new Error("Invalid credentials");
    }

    const token = jwtService.generateToken({
      userId: user.id,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }

  async logout() {
    throw new Error("Not implemented");
  }

  async refresh() {
    throw new Error("Not implemented");
  }

  async forgotPassword() {
    throw new Error("Not implemented");
  }

  async resetPassword() {
    throw new Error("Not implemented");
  }
}

export const authService = new AuthService();
