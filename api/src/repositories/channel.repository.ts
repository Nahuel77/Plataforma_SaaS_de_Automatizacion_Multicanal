import { prisma } from "../config/prisma";
import { ChannelType } from "@prisma/client";
import { ChannelStatus } from "@prisma/client";

export interface CreateChannelData {
  businessId: string;
  name: string;
  type: ChannelType;
  status: ChannelStatus;
}

export class ChannelRepository {
  async create(data: CreateChannelData) {
    return prisma.channel.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.channel.findUnique({
      where: {
        id,
        status: {
          not: ChannelStatus.DISABLED,
        },
      },
      include: {
        whatsappInstance: true,
        instagramInstance: true,
      },
    });
  }

  async findManyByBusinessId(businessId: string) {
    return prisma.channel.findMany({
      where: {
        businessId,
        status: {
          not: ChannelStatus.DISABLED,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async update(
    id: string,
    data: Partial<{
      type: ChannelType;
      status: ChannelStatus;
    }>,
  ) {
    return prisma.channel.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.channel.delete({
      where: { id },
    });
  }

  async deleteManyByBusinessId(businessId: string) {
  return prisma.channel.deleteMany({
    where: {
      businessId,
    },
  });
}
}

export const channelRepository = new ChannelRepository();
