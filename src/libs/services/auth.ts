import {
  ID,
  type Models,
} from "appwrite";
import { account } from "../appwrite";

export type AuthUser =
  Models.User<Models.Preferences>;

export async function getCurrentUser() {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

export async function loginWithEmailPassword(
  email: string,
  password: string,
) {
  await account.createEmailPasswordSession(
    {
      email,
      password,
    },
  );

  return account.get();
}

export async function registerWithEmailPassword(
  email: string,
  password: string,
) {
  await account.create({
    userId: ID.unique(),
    email,
    password,
  });

  return loginWithEmailPassword(
    email,
    password,
  );
}

export async function logoutCurrentUser() {
  await account.deleteSession({
    sessionId: "current",
  });
}
