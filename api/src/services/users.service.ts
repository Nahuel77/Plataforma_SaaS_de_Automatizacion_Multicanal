import { UsersRepository } from "../repositories/users.repository";

export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getUserInfo(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async deleteUser(id: string) {
    return this.usersRepository.deleteUser(id);
  }
}

const usersRepository = new UsersRepository();
export const userService = new UsersService(usersRepository);
