import { prisma } from "../config/prisma";
import { CreateBusinessRepositoryDTO } from "../validations/business.schemas";

export class BusinessRepository {
  async create(data: CreateBusinessRepositoryDTO) {
    const { userId, ...rest } = data;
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
        deletedAt: null,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async edit(id: string, data: any) {
    return prisma.business.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.description !== undefined && {
          description: data.description,
        }),
        ...(data.city !== undefined && { city: data.city }),
        ...(data.address !== undefined && { address: data.address }),
        ...(data.businessHour !== undefined && {
          businessHour: data.businessHour,
        }),
      },
    });
  }

  async delete(id: string) {
    return prisma.$transaction(async (tx) => {
      // 1. borrar channels físicamente
      await tx.channel.deleteMany({
        where: {
          businessId: id,
        },
      });

      // 2. soft delete del business
      return tx.business.update({
        where: { id },
        data: {
          deletedAt: new Date(),
        },
      });
    });
  }
}

export const businessRepository = new BusinessRepository();
