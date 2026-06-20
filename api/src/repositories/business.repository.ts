import { prisma } from "../config/prisma";
import { CreateBusinessRepositoryDTO } from "../validations/business.schemas";

export class BusinessRepository {
  async create(data: CreateBusinessRepositoryDTO) {
    const { userId, ...rest } = data;
    console.log("USER ID REPOSITORY:", data.userId);
    if (!userId) {
      throw new Error("userId is missing in repository");
    }

    return prisma.business.create({
      data: {
        ...rest,
        description: rest.description ?? null,

        user: {
          connect: {
            id: userId,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return prisma.business.findUnique({
      where: {
        id,
      },
    });
  }

  async findManyByUserId(userId: string) {
    return prisma.business.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }
}

export const businessRepository = new BusinessRepository();
