import { Request, Response } from "express";

export async function evolutionWebhook(req: Request, res: Response) {
  console.log(JSON.stringify(req.body, null, 2));

  return res.sendStatus(200);
}

// export async function evolutionWebhook(req: Request, res: Response) {
//   const event = req.body.event;

//   switch (event) {
//     case "connection.update":
//       // conexión del WhatsApp
//       break;

//     case "qrcode.updated":
//       // nuevo QR
//       break;

//     case "messages.upsert":
//       // llegó un mensaje
//       break;

//     default:
//       break;
//   }

//   return res.sendStatus(200);
// }
