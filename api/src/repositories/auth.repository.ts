import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";
import { RegisterDTO } from "../dto/RegisterDTO";

export class AuthRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async register(data: RegisterDTO) {
    return prisma.user.create({ data });
  }
}
