import { importPKCS8, importSPKI } from "jose";
import * as crypto from "crypto";
import { getSecret } from "../lib/infisical.server";

// JWT Token Expiry
export const ACCESS_TOKEN_EXPIRY = 900;
export const REFRESH_TOKEN_EXPIRY = 3600 * 24 * 30;

export let EDDSA_PRIVATE_KEY: CryptoKey;
export let EDDSA_PUBLIC_KEY: CryptoKey;

export async function loadEdDSAKey() {
  const private_key_str = Buffer.from(
    await getSecret("EDDSA_PRIVATE_KEY"),
    "base64",
  ).toString("utf-8");
  EDDSA_PRIVATE_KEY = await importPKCS8(private_key_str, "EdDSA");
  const public_key_str: string = crypto
    .createPublicKey(private_key_str)
    .export({
      type: "spki",
      format: "pem",
    })
    .toString();
  EDDSA_PUBLIC_KEY = await importSPKI(public_key_str, "EdDSA");
}

await loadEdDSAKey();
