import { businessRepository } from "../repositories/business.repository";
import {
  businessSchema,
  CreateBusinessDTO,
} from "../validations/business.schemas";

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
}

export const businessService = new BusinessService();
