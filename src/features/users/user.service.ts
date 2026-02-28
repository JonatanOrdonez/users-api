import { UserRepository } from './user.repository';
import { CreateUserDTO, User } from './user.types';
import Boom from '@hapi/boom';

export class UserService {
  private userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  getUsers = async (): Promise<User[]> => {
    return this.userRepository.getUsers();
  };

  createUser = async (user: CreateUserDTO): Promise<User> => {
    return this.userRepository.createUser(user);
  };

  deleteUser = async (userId: string): Promise<void> => {
    const userFound = await this.userRepository.getUserById(userId);

    if (!userFound) {
      throw Boom.notFound('User not found');
    }

    await this.userRepository.deleteUser(userId);
  };
}
