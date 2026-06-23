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
}

export const instagramProviderService = new InstagramProviderService();
