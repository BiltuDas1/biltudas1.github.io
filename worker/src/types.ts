export type Bindings = {
	// Infisical credentials
	INFISICAL_CLIENT_ID: string;
	INFISICAL_CLIENT_SECRET: string;
	INFISICAL_PROJECT_ID: string;

	// Other bindings
	PHONE_REVEAL_LIMITER: RateLimit;
	ALLOWED_ORIGINS: string;
};
