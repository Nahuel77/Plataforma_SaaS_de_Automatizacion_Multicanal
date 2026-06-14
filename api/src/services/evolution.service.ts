// import { CreateChannelInput } from "../validations/channel.schemas";
import axios from "axios";

export class EvolutionService {
  async createInstance(instanceName: string) {
    const response = await axios.post(
      `${process.env.EVOLUTION_API_URL}/instance/create`,
      { instanceName, integration: "WHATSAPP-BAILEYS" },
      { headers: { apikey: process.env.EVOLUTION_API_KEY } },
    );
    return response.data;
  }

  async getQrCode(instanceName: string) {
    const response = await axios.get(
      `${process.env.EVOLUTION_API_URL}/instance/connect/${instanceName}`,
      {
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      },
    );

    return response.data;
  }

  async fetchInstances(instanceName: string) {
    const response = await axios.get(
      `${process.env.EVOLUTION_API_URL}/instance/fetchInstances`,
      {
        params: {
          instanceName,
        },
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      },
    );

    return response.data;
  }

  async getStatus() {}

  async sendMessage(instanceName: string, to: string, message: string) {
    const response = await axios.post(
      `${process.env.EVOLUTION_API_URL}/message/sendText/${instanceName}`,
      {
        number: to,
        text: message,
      },
      {
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      },
    );

    return response.data;
  }

  async logout(instanceName: string) {
    const response = await axios.delete(
      `${process.env.EVOLUTION_API_URL}/instance/logout/${instanceName}`,
      {
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      },
    );

    return response.data;
  }

  async deleteInstance(instanceName: string) {
    const response = await axios.delete(
      `${process.env.EVOLUTION_API_URL}/instance/delete/${instanceName}`,
      {
        headers: {
          apikey: process.env.EVOLUTION_API_KEY,
        },
      },
    );

    return response.data;
  }
}

export const evolutionService = new EvolutionService();
