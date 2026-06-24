import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client";
import { AuthSchema } from "../schema/schema";
import { HttpError } from "./errors";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not defined in .env");

type LoginResult = {
  token: string;
  id: string;
  email: string | null;
  fullName: string;
  role: string;
};

export const AuthService = {

  async login(payload: unknown): Promise<LoginResult> {
    const { error, value } = AuthSchema.validate(payload, {
      abortEarly: true,
      stripUnknown: true,
    });

    if (error) {
      throw new HttpError(400, error.details[0]?.message ?? "Invalid payload");
    }

    const { email, password } = value as { email: string; password: string };

    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });

console.log(`user is`, user)

    if (!user || !user.password) {
      throw new HttpError(400, "Invalid credentials");
    }

    let isValid = false;
    try {
      isValid = await argon2.verify(user.password, password);
    } catch (verifyError) {
      throw new HttpError(400, "Invalid credentials", verifyError);
    }

    if (!isValid) {
      throw new HttpError(400, "Invalid credentials");
    }


    // STORE token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role.name },
      JWT_SECRET,
      { algorithm: "HS256", expiresIn: "1d" }
    );

    const fullName =
      user.fullName ||
      `${user.firstName} ${user.middleName ?? ""} ${user.lastName}`.trim();

    return {
      token,
      id: user.id,
      email: user.email,
      fullName,
      role: user.role.name,
    };
  },


async userRegistration(incomingData: any) {
  const { password, ...rest } = incomingData;

  const clientRole = await prisma.role.findFirst({
    where: {
      name: "Client",
    },
  });

  if (!clientRole) {
    throw new Error("Client role not found");
  }

  const hashedPassword = await argon2.hash(password);

  return prisma.user.create({
    data: {
      ...rest,
      password: hashedPassword,
      roleId: clientRole.id,
    },
  });
}
};
