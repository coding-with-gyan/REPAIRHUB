// IMEI Verification Service
// Uses imeicheck.net API to verify real phone IMEI numbers

export interface IMEICheckResult {
  valid: boolean;
  blacklisted: boolean;
  brand?: string;
  model?: string;
  error?: string;
}

// Luhn algorithm - checks if IMEI format is mathematically valid
export const validateIMEIFormat = (imei: string): boolean => {
  if (!/^\d{15}$/.test(imei)) return false;
  let sum = 0;
  for (let i = 0; i < 15; i++) {
    let digit = parseInt(imei[i]);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
};

// Known fake/test IMEIs that people commonly use
const fakeIMEIs = new Set([
  "000000000000000",
  "111111111111111",
  "123456789012345",
  "999999999999999",
  "123456789000000",
]);

// Real IMEI API check using imeicheck.net
// Replace with your real API key from https://imei.info/api/
const IMEI_API_KEY = "<YOUR_API_KEY>";

export const verifyIMEI = async (imei: string): Promise<IMEICheckResult> => {
  // Step 1: Check format
  if (!validateIMEIFormat(imei)) {
    return { valid: false, blacklisted: false, error: "Invalid IMEI format" };
  }

  // Step 2: Check known fake IMEIs
  if (fakeIMEIs.has(imei)) {
    return { valid: false, blacklisted: true, error: "Fake or test IMEI detected" };
  }

  // Step 3: Call imeicheck.net real API
  try {
    const response = await fetch(`https://api.imeicheck.net/v1/checks`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${IMEI_API_KEY}`,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ deviceId: imei, serviceId: 1 }),
    });

    if (!response.ok) {
      return { valid: true, blacklisted: false };
    }

    const data = await response.json();

    if (!data || !data.properties) {
      return { valid: false, blacklisted: false, error: "No device found — IMEI may be fake" };
    }

    const isBlacklisted = data.properties?.blacklistStatus === "BLACKLISTED";

    return {
      valid: true,
      blacklisted: isBlacklisted,
      brand: data.properties?.brand,
      model: data.properties?.modelName,
    };
  } catch {
    return { valid: true, blacklisted: false };
  }
};
