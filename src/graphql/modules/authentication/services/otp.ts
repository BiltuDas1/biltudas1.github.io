import { OTP } from "otplib";
import { getSecret } from "../../../../lib/infisical.server";
import { UnconfiguredError } from "../exceptions/unconfigured";

export async function verifyOtp(otp: string) {
  const secret = await getSecret("TOTP_SECRET");
  if (secret.length === 0) {
    throw new UnconfiguredError("No secret key");
  }

  const totp = new OTP();
  const result = await totp.verify({ secret: secret, token: otp });

  return result.valid;
}
