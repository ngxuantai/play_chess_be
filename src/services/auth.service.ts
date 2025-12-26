import { prisma } from "../prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = "1d";

interface RegisterDTO {
  email: string;
  full_name: string;
  user_name: string;
  password: string;
}

interface LoginDTO {
  email: string;
  password: string;
}

export const register = async (data: RegisterDTO) => {
  const { email, full_name, user_name, password } = data;
  console.log(data);

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { user_name }],
    },
  });

  console.log(existingUser);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      full_name,
      user_name,
      password: hashedPassword,
    },
    select: {
      id: true,
      email: true,
      user_name: true,
      role: true,
    },
  });

  return user;
};

export const login = async (data: LoginDTO) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  console.log(user);
  console.log(JWT_SECRET);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      username: user.user_name,
      role: user.role,
    },
  };
};
