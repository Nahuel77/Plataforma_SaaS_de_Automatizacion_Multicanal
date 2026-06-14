import { prisma } from "../config/prisma";
import { Channel } from "@prisma/client";

export interface CreateChannelData {
  instanceId: string;
  type: "WHATSAPP" | "INSTAGRAM";
  status: string;
  externalId?: string | null;
  externalName?: string | null;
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
      },
    });
  }

  async update(id: string, data: Partial<Channel>) {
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
