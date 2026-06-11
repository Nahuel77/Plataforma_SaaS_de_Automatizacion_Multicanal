import { CreateChannelInput } from "../validations/channel.schemas";

export class EvolutionService {
  async createInstance(data: CreateChannelInput) {}

  async getQrCode() {}

  async getStatus() {}

  async sendMessage() {}
}

export const evolutionService = new EvolutionService();
