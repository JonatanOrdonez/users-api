import express, { Router } from 'express';
import { NODE_ENV, PORT } from './config';
import { UserRouter } from './features/users/user.router';
import cors from 'cors';
import { UserController } from './features/users/user.controller';
import { errorsMiddleware } from './middlewares/errorsMiddleware';
import { UserService } from './features/users/user.service';
import { createDatabasePool } from './config/database';
import { UserRepository } from './features/users/user.repository';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello, World!!!!!');
});

const apiRouter = Router();
app.use('/api', apiRouter);

const dbPool = createDatabasePool();

const userRepository = new UserRepository(dbPool);

const userService = new UserService(userRepository);

const userController = new UserController(userService);

const userRouter = new UserRouter(userController);
apiRouter.use(userRouter.router);

app.use(errorsMiddleware);

if (NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log('Server is running on http://localhost:' + PORT);
  });
}

export default app;
