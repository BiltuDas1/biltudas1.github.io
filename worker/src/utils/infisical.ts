type InfisicalConfig = {
	INFISICAL_CLIENT_ID: string;
	INFISICAL_CLIENT_SECRET: string;
	INFISICAL_PROJECT_ID: string;
};

type AuthResponse = {
	accessToken: string;
	expiresIn: number;
};

type SecretResponse = {
	secrets: {
		secretKey: string;
		secretValue: string;
	}[];
};

let tokenCache: {
	token: string;
	expiresAt: number;
} | null = null;

let tokenPromise: Promise<string> | null = null;

async function getAccessToken(env: InfisicalConfig): Promise<string> {
	// Reuse cached token if it has more than 60 seconds remaining.
	if (tokenCache && Date.now() < tokenCache.expiresAt - 60_000) {
		return tokenCache.token;
	}

	if (!tokenPromise) {
		tokenPromise = (async () => {
			const body = new URLSearchParams({
				clientId: env.INFISICAL_CLIENT_ID,
				clientSecret: env.INFISICAL_CLIENT_SECRET,
			});

			const response = await fetch('https://app.infisical.com/api/v1/auth/universal-auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
				body,
			});

			if (!response.ok) {
				throw new Error(`Infisical authentication failed: ${response.status}`);
			}

			const data = (await response.json()) as AuthResponse;

			if (!data.accessToken || !data.expiresIn) {
				throw new Error('Invalid Infisical authentication response');
			}

			tokenCache = {
				token: data.accessToken,
				expiresAt: Date.now() + data.expiresIn * 1000,
			};

			return data.accessToken;
		})().finally(() => {
			tokenPromise = null;
		});
	}

	return tokenPromise;
}

export async function getSecret(env: InfisicalConfig, secretName: string): Promise<string> {
	const token = await getAccessToken(env);

	const params = new URLSearchParams({
		workspaceId: env.INFISICAL_PROJECT_ID,
		environment: 'prod',
		secretPath: '/',
		secretName,
	});

	const response = await fetch(`https://app.infisical.com/api/v3/secrets/raw?${params}`, {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch Infisical secret "${secretName}": ${response.status}`);
	}

	const data = (await response.json()) as SecretResponse;

	const secret = data.secrets?.find((item) => item.secretKey === secretName);

	if (!secret) {
		throw new Error(`Infisical secret "${secretName}" was not found`);
	}

	return secret.secretValue;
}
