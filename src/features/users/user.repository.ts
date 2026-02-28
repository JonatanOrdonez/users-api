import { Pool } from 'pg';
import { CreateUserDTO, User } from './user.types';

export class UserRepository {
  private pool: Pool;
  constructor(pool: Pool) {
    this.pool = pool;
  }

  getUsers = async (): Promise<User[]> => {
    const result = await this.pool.query<User>('SELECT * FROM users');
    return result.rows;
  };

  getUserById = async (userId: string): Promise<User | null> => {
    const result = await this.pool.query<User>(
      'SELECT * FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  };

  createUser = async (user: CreateUserDTO): Promise<User> => {
    const result = await this.pool.query<User>(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [user.name, user.email]
    );
    return result.rows[0];
  };

  deleteUser = async (userId: string): Promise<void> => {
    await this.pool.query('DELETE FROM users WHERE id = $1', [userId]);
  };
}
