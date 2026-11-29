import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

// Scrypt creates a salted, one-way hash; passwords are never stored as plain text.
const scrypt = promisify(scryptCallback);
const KEY_LENGTH = 64;

const hashPassword = async (password) => {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = await scrypt(password, salt, KEY_LENGTH);
    return `scrypt$${salt}$${derivedKey.toString("hex")}`;
};

const verifyPassword = async (password, storedHash) => {
    if (typeof storedHash !== "string") {
        return false;
    }

    const [algorithm, salt, keyHex] = storedHash.split("$");
    if (algorithm !== "scrypt" || !/^[0-9a-f]{32}$/.test(salt || "") ||
        !/^[0-9a-f]{128}$/.test(keyHex || "")) {
        return false;
    }

    const expectedKey = Buffer.from(keyHex, "hex");
    const actualKey = await scrypt(password, salt, KEY_LENGTH);
    return timingSafeEqual(expectedKey, actualKey);
};

export { hashPassword, verifyPassword };
