import { auth, currentUser } from "@clerk/nextjs/server";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  imageUrl?: string;
  isDemo: boolean;
};

export async function getSessionUser(): Promise<SessionUser> {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
    return {
      id: "demo-user",
      email: "demo@explainmycode.ai",
      name: "Demo Architect",
      isDemo: true,
    };
  }

  const { userId } = await auth();

  if (!userId) {
    return {
      id: "anonymous",
      email: "anonymous@explainmycode.ai",
      name: "Anonymous reviewer",
      isDemo: true,
    };
  }

  const user = await currentUser();

  return {
    id: userId,
    email: user?.emailAddresses[0]?.emailAddress ?? "unknown@explainmycode.ai",
    name: user?.fullName ?? user?.username ?? "Repository reviewer",
    imageUrl: user?.imageUrl,
    isDemo: false,
  };
}
