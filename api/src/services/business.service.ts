import { businessRepository } from "../repositories/business.repository";
import {
  businessSchema,
  CreateBusinessDTO,
} from "../validations/business.schemas";
import { channelService } from "./channel/channel.service";

export class BusinessService {
  async create(userId: string, data: CreateBusinessDTO) {
    const validatedData = businessSchema.parse(data);

    return businessRepository.create({
      ...validatedData,
      userId,
    });
  }

  async getById(id: string) {
    const business = await businessRepository.findById(id);

    if (!business) {
      throw new Error("Business not found");
    }

    return business;
  }

  async getManyByUserId(userId: string) {
    return businessRepository.findManyByUserId(userId);
  }

  async editBusiness(id: string, data: any) {
    return businessRepository.edit(id, data);
  }

  async deleteBusiness(id: string) {
    await channelService.deleteManyByBusinessId(id);
    await businessRepository.delete(id);
  }
}

export const businessService = new BusinessService();
