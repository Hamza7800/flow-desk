"use server";

import { appCache } from "@/lib/cache";
import { auth } from "@/server/better-auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getAuthenticatedUser = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user || !session?.user.id) {
    return {
      success: false,
      message: "Unauthorized: You must be logged in",
    };
  }

  return {
    success: true,
    user: session.user,
  };
};

export const clearServerCache = async () => {
  await appCache.clear();
  revalidatePath("/", "layout");
};
