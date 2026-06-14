import { prisma } from "../config/prisma";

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
}

export const channelRepository = new ChannelRepository();
