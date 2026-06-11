import { prisma } from "../config/prisma";
import { RegisterDTO } from "../validations/auth.schemas";

export class AuthRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email, deletedAt: null },
    });
  }

  // async findByEmailIncludingDeleted(email: string) {
  //   return prisma.user.findUnique({
  //     where: { email },
  //   });
  // }

  async register(data: RegisterDTO) {
    return prisma.user.create({ data });
  }
}
