import { prisma } from "../config/prisma";
import { CreateBusinessRepositoryDTO } from "../validations/business.schemas";

export class BusinessRepository {
  async create(data: CreateBusinessRepositoryDTO) {
    return prisma.business.create({ data });
  }

  async findById(id: string) {
    return prisma.business.findUnique({
      where: {
        id,
      },
    });
  }
}

export const businessRepository = new BusinessRepository();
