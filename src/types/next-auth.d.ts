import "next-auth";

declare module "next-auth" {
  interface User {
    id?: string;
    username?: string;
    plan?: string;
    role?: string;
  }

  interface Session {
    user?: User;
  }
}
