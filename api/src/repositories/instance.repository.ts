import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export class InstanceRepository {
  async create(data: { name: string; accessToken: string; status: string }) {
    return prisma.instance.create({
      data,
    });
  }

  async findAll() {
    return prisma.instance.findMany();
  }

  async findById(id: string) {
    return prisma.instance.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: string, data: Prisma.InstanceUpdateInput) {
    return prisma.instance.update({
      where: { id },
      data,
    });
  }
}

export const instanceRepository = new InstanceRepository();
