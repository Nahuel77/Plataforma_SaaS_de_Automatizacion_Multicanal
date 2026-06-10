import crypto from "crypto";
import { CreateInstanceDto } from "../dto/create-instance.dto";
import { instanceRepository } from "../repositories/instance.repository";
import { InstanceStatus } from "../domain/enums/instance-status.enum";

export class InstanceService {
  async create(data: CreateInstanceDto, userId: string) {
    return instanceRepository.create({
      name: data.name,
      accessToken: crypto.randomBytes(32).toString("hex"),
      status: InstanceStatus.CREATED,
      userId,
    });
  }

  async findAll() {
    return instanceRepository.findAll();
  }

  async findById(id: string) {
    return instanceRepository.findById(id);
  }

  async updateStatus(id: string, status: InstanceStatus) {
    const instance = await instanceRepository.findById(id);

    if (!instance) {
      return null;
    }

    return instanceRepository.update(id, {
      status,
    });
  }
}

export const instanceService = new InstanceService();
