import { Hono } from 'hono';
import { postRouter } from './routes/post';
import { userRouter } from './routes/user';

const app = new Hono<{
	Bindings: {
		ACCELERATE_URL: string;
		JWT_SECRET: string;
	}
}>();

app.route('/api/v1/post', postRouter);
app.route('/api/v1/user', userRouter);

export default app;