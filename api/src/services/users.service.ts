import { UsersRepository } from "../repositories/users.repository";

export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getMe(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async deleteMe(id: string) {
    //considerara pasar email en lugar  de id
    return this.usersRepository.deleteUser(id);
  }
}
