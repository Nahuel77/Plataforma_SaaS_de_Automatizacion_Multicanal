import { Prisma, WhatsAppInstanceStatus } from "@prisma/client";

import { prisma } from "../config/prisma";

export class WhatsAppInstanceRepository {

  async create(
    data: Prisma.WhatsAppInstanceUncheckedCreateInput
  ) {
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

  async findByProviderInstanceId(
    providerInstanceId: string
  ) {
    return prisma.whatsAppInstance.findUnique({
      where: { providerInstanceId },
      include: {
        channel: true,
      },
    });
  }

  async update(
    id: string,
    data: Prisma.WhatsAppInstanceUpdateInput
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
      status: WhatsAppInstanceStatus;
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

  async updateStatus(
    channelId: string,
    status: WhatsAppInstanceStatus
  ) {
    return prisma.whatsAppInstance.update({
      where: { channelId },
      data: { status },
    });
  }

}

export const whatsappInstanceRepository =
  new WhatsAppInstanceRepository();