import { Request, Response } from "express";
import { businessService } from "../services/business.service";

export async function getBusiness(req: Request, res: Response) {
  try {
    const userId = req.user.userId;
    const businesses = await businessService.getManyByUserId(userId);

    return res.status(200).json(businesses);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function createBusiness(req: Request, res: Response) {
  try {
    const userId = req.user.userId;
    if (!userId) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const business = await businessService.create(userId, req.body);

    return res.status(201).json(business);
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      message: "Failed to create business",
    });
  }
}

export async function getBusinessById(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const business = await businessService.getById(id);

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    return res.json(business);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
}

export async function editBusiness(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    const updatedBusiness = await businessService.editBusiness(id, req.body);

    return res.status(200).json(updatedBusiness);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function deleteBusiness(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    await businessService.deleteBusiness(id);

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}
