export class HealthService {
  async check() {
    return {
      status: "ok",
      uptime: process.uptime(),
    };
  }
}

export const healthService = new HealthService();
