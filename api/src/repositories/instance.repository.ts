import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";
import { InstanceStatus } from "../domain/enums/instance-status.enum";

export class InstanceRepository {
  async create(data: {
    name: string;
    accessToken: string;
    status: InstanceStatus;
    userId: string;
  }) {
    return prisma.instance.create({
      data,
    });
  }

  async findAll() {
    return prisma.instance.findMany(); // filtrar por usuario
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
