"use server";

import { db, auth } from "@/firebase/admin";
import { cookies } from "next/headers";

const ONE_WEEK = 60 * 60 * 24 * 7;

export const SignUp = async (params: SignUpParams) => {
  const { uid, name, email } = params;

  try {
    const userRecord = await db.collection("users").doc(uid).get();
    if (userRecord.exists) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    await db.collection("users").doc(uid).set({
      name,
      email,
    });

    return {
      success: true,
      message: "Account created successfully please sign in",
    };
  } catch (error: any) {
    console.log("Error creating user", error);

    if (error.code === "auth/email-already-exists") {
      return {
        success: false,
        message: "This email is already in use",
      };
    }

    return {
      success: false,
      message: "Failed to create an account",
    };
  }
};

export const SignIn = async (params: SignInParams) => {
  const { email, idToken } = params;
  try {
    const userRecord = await auth.getUserByEmail(email);
    if (!userRecord) {
      return {
        success: false,
        message: "User does not exist create an account instead",
      };
    }

    await setSessionCookies(idToken);
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to login to an account",
    };
  }
};

export const setSessionCookies = async (tokenId: string) => {
  const cookieStore = await cookies();
  const sessionCookies = await auth.createSessionCookie(tokenId, {
    expiresIn: ONE_WEEK * 1000,
  });

  cookieStore.set("session", sessionCookies, {
    maxAge: ONE_WEEK,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
};

export const getCurrentUser = async (): Promise<User | null> => {
  const cookieStore = await cookies();
  const sessionCookies = cookieStore.get("session")?.value;
  if (!sessionCookies) return null;

  try {
    const decodedClaims = await auth.verifySessionCookie(sessionCookies, true);

    const userRecord = await db
      .collection("users")
      .doc(decodedClaims.uid)
      .get();

    if (!userRecord) return null;

    return {
      ...userRecord.data(),
      id: userRecord.id,
    } as User;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const isAuthenticated = async () => {
  const user = await getCurrentUser();

  return !!user;
};
