export class InstagramProviderService {
  async create(channelId: string) {
    // OAuth flow futuro
    return {
      channelId,
      status: "PENDING_OAUTH",
    };
  }

  async delete(channelId: string) {
    // revoke token
  }

  async disconnect(channelId: string) {
    // disc
  }
}

export const instagramProviderService = new InstagramProviderService();
