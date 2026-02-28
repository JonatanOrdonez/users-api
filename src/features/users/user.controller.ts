import { Request, Response } from 'express';
import Boom from '@hapi/boom';
import { UserService } from './user.service';

export class UserController {
  private userService: UserService;
  constructor(userService: UserService) {
    this.userService = userService;
  }

  getUsers = async (req: Request, res: Response) => {
    const users = await this.userService.getUsers();
    return res.json(users);
  };

  createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;

    if (name === undefined) {
      throw Boom.badRequest('Name is required');
    }

    if (email === undefined) {
      throw Boom.badRequest('Email is required');
    }

    const user = await this.userService.createUser({
      name,
      email,
    });

    return res.json(user);
  };

  deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.userService.deleteUser(String(id));
    return res.send('User deleted');
  };
}
