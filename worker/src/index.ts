import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { getSecret } from './utils/infisical';
import { Bindings } from './types';

type TurnstileResponse = {
	success: boolean;
	hostname?: string;
	action?: string;
	'error-codes'?: string[];
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', async (c, next) => {
	const allowedOrigins = c.env.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim());

	return cors({
		origin: allowedOrigins,
		allowMethods: ['POST'],
		allowHeaders: ['Content-Type'],
	})(c, next);
});

app.get('/', (c) => {
	return c.text('');
});

app.post('/getPhoneNumber', async (c) => {
	// Apply rate limiting
	const ip = c.req.header('CF-Connecting-IP') ?? 'unknown';

	const { success } = await c.env.PHONE_REVEAL_LIMITER.limit({
		key: ip,
	});

	if (!success) {
		return c.json(
			{
				status: false,
				message: 'Too many requests. Please try again later.',
			},
			429,
		);
	}

	// Parse request body
	let body: { token?: string };

	try {
		body = await c.req.json<{ token?: string }>();
	} catch {
		return c.json({ status: false, message: 'Invalid JSON body' }, 400);
	}

	if (typeof body.token !== 'string' || !body.token.trim()) {
		return c.json({ status: false, message: 'Missing CAPTCHA token' }, 400);
	}

	// CAPTCHA verification
	const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			secret: await getSecret(c.env, 'TURNSTILE_SECRET_KEY'),
			response: body.token,
		}),
	});

	const result: TurnstileResponse = await verification.json();

	if (
		!result.success ||
		(result.hostname !== 'biswajitdas.in' && result.hostname !== 'localhost') ||
		result.action !== 'phone_number_reveal'
	) {
		return c.json({ status: false, message: 'CAPTCHA verification failed' }, 403);
	}

	const phone = await getSecret(c.env, 'PHONE_NUMBER');

	return c.json({
		status: true,
		message: 'Token received',
		data: {
			phone: phone,
		},
	});
});

export default app;
