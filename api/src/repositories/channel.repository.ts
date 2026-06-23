import { prisma } from "../config/prisma";
import { Channel, ChannelType } from "@prisma/client";

export interface CreateChannelData {
  businessId: string;
  type: ChannelType;
  status: string;
}

export class ChannelRepository {
  async create(data: CreateChannelData) {
    return prisma.channel.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.channel.findUnique({
      where: { id },
      include: {
        whatsappInstance: true,
        instagramInstance: true,
      },
    });
  }

  async findByBusinessId(businessId: string) {
    return prisma.channel.findMany({
      where: { businessId },
    });
  }

  async update(
    id: string,
    data: Partial<{
      type: ChannelType;
      status: string;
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
}

export const channelRepository = new ChannelRepository();
