import { businessRepository } from "../repositories/business.repository";
import {
  businessSchema,
  CreateBusinessDTO,
} from "../validations/business.schemas";

export class BusinessService {
  async create(userId: string, data: CreateBusinessDTO) {
    console.log("USER ID SERVICE:", userId);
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
    console.log("userId desde el service: ", userId);
    return businessRepository.findManyByUserId(userId);
  }
}

export const businessService = new BusinessService();
