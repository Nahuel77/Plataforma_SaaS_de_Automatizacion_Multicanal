import { Request, Response } from "express";
import { instanceService } from "../services/instance.service";
import { InstanceStatus } from "../domain/enums/instance-status.enum";

export async function createInstance(req: Request, res: Response) {
  const result = await instanceService.create(req.body, req.user!.userId);

  return res.status(201).json(result);
}

export async function getInstances(req: Request, res: Response) {
  const result = await instanceService.findAll();

  return res.json(result);
}

export async function getInstanceById(req: Request, res: Response) {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({
      message: "Invalid id",
    });
  }

  const instance = await instanceService.findById(id);

  if (!instance) {
    return res.status(404).json({
      message: "Instance not found",
    });
  }

  return res.json(instance);
}

export async function updateInstanceStatus(req: Request, res: Response) {
  const id = req.params.id;
  const { status } = req.body;

  if (typeof id !== "string") {
    return res.status(400).json({
      message: "Invalid id",
    });
  }

  const isValidStatus = Object.values(InstanceStatus).includes(status);

  if (!isValidStatus) {
    return res.status(400).json({
      message: "Invalid status",
      validStatuses: Object.values(InstanceStatus),
    });
  }

  const updated = await instanceService.updateStatus(id, status);

  if (!updated) {
    return res.status(404).json({
      message: "Instance not found",
    });
  }

  return res.json(updated);
}

export async function deleteInstanceController(req: Request, res: Response) {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({
      message: "Invalid id",
    });
  }
  const updated = "Borrado";
  return res.json(updated);
  //logica: aqui se debe agregar a las instancias un estado tipo "borrado: bool"
  //para no ser leido luego por otras funciones, como getInstances.
}
