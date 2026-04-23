import jwt from "jsonwebtoken";

const loginAdmin = async (password: string) => {
  // Hardcoded for now. Apni chaile env theke nite paren (process.env.ADMIN_PASS)
  const ADMIN_PASSWORD = "modasource_admin"; 

  if (password !== ADMIN_PASSWORD) {
    throw new Error("Invalid admin password");
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "secret_key", {
    expiresIn: "1d",
  });

  return { token };
};

export const AuthService = { loginAdmin };