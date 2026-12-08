import { InfisicalSDK } from "@infisical/sdk";

let readClientPromise: Promise<InfisicalSDK> | undefined;
let writeClientPromise: Promise<InfisicalSDK> | undefined;

async function createClient(
  clientId: string,
  clientSecret: string,
): Promise<InfisicalSDK> {
  const client = new InfisicalSDK({
    siteUrl: "https://app.infisical.com",
  });

  await client.auth().universalAuth.login({
    clientId,
    clientSecret,
  });

  return client;
}

function getReadClient() {
  if (!readClientPromise) {
    readClientPromise = createClient(
      process.env.INFISICAL_CLIENT_ID!,
      process.env.INFISICAL_CLIENT_SECRET!,
    ).catch((error) => {
      readClientPromise = undefined;
      throw error;
    });
  }

  return readClientPromise;
}

function getWriteClient() {
  if (!writeClientPromise) {
    writeClientPromise = createClient(
      process.env.INFISICAL_CLIENT_ID_RW!,
      process.env.INFISICAL_CLIENT_SECRET_RW!,
    ).catch((error) => {
      writeClientPromise = undefined;
      throw error;
    });
  }

  return writeClientPromise;
}

const projectId = process.env.INFISICAL_PROJECT_ID!;
const environment = "prod";
const secretPath = "/";

export async function getSecret(secretName: string) {
  const client = await getReadClient();

  const secret = await client.secrets().getSecret({
    environment,
    projectId,
    secretName,
    secretPath,
  });

  return secret.secretValue;
}

export async function setSecret(secretName: string, secretValue: string) {
  const client = await getWriteClient();

  return client.secrets().createSecret(secretName, {
    environment,
    projectId,
    secretValue,
    secretPath,
  });
}

export async function updateSecret(secretName: string, secretValue: string) {
  const client = await getWriteClient();

  return client.secrets().updateSecret(secretName, {
    environment,
    projectId,
    secretValue,
    secretPath,
  });
}
