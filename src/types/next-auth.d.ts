import "next-auth";
import { Role } from "@/generated/prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      points: number;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    points: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string;
    id: string;
    points: number;
  }
}
