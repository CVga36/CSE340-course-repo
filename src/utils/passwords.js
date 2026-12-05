import bcrypt from "bcrypt";

// Hash a password before saving it
const hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};

// Check a password during login
const verifyPassword = async (password, passwordHash) => {
    if (!passwordHash || !passwordHash.startsWith("$2")) {
        return false;
    }

    return await bcrypt.compare(password, passwordHash);
};

export { hashPassword, verifyPassword };