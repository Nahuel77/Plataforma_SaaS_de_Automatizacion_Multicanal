import { prisma } from "../config/prisma";

export class WhatsAppInstanceRepository {
  async create(data: {
    channelId: string;
    name: string;
    accessToken: string;
    status: string;
  }) {
    return prisma.whatsAppInstance.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.whatsAppInstance.findUnique({
      where: { id },
    });
  }

  async findByChannelId(channelId: string) {
    return prisma.whatsAppInstance.findUnique({
      where: { channelId },
    });
  }

  async update(
    id: string,
    data: Partial<{
      name: string;
      accessToken: string;
      status: string;
    }>,
  ) {
    return prisma.whatsAppInstance.update({
      where: { id },
      data,
    });
  }

  async updateByChannelId(
    channelId: string,
    data: Partial<{
      name: string;
      accessToken: string;
      status: string;
    }>,
  ) {
    return prisma.whatsAppInstance.update({
      where: { channelId },
      data,
    });
  }

  async deleteByChannelId(channelId: string) {
    return prisma.whatsAppInstance.delete({
      where: { channelId },
    });
  }
}

export const whatsappInstanceRepository = new WhatsAppInstanceRepository();
