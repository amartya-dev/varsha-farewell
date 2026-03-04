"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export type Wish = {
  id: number;
  authorName: string;
  message: string;
  likes: number;
  createdAt: string;
};

export async function getWishes(): Promise<Wish[]> {
  try {
    const result = await db.execute(
      "SELECT * FROM wishes ORDER BY createdAt DESC",
    );
    // Map the results to plain JavaScript objects to avoid Next.js serialization errors
    // when passing between Server and Client components.
    return result.rows.map((row) => ({
      id: row.id as number,
      authorName: row.authorName as string,
      message: row.message as string,
      likes: row.likes as number,
      createdAt: row.createdAt as string,
    }));
  } catch (error) {
    console.error("Failed to fetch wishes:", error);
    return [];
  }
}

export async function addWish(formData: FormData) {
  const authorName = formData.get("authorName") as string;
  const message = formData.get("message") as string;

  if (!authorName || !message) {
    throw new Error("Author name and message are required");
  }

  try {
    await db.execute({
      sql: "INSERT INTO wishes (authorName, message) VALUES (?, ?)",
      args: [authorName, message],
    });

    // Revalidate the main page to show new wishes
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Failed to add wish:", error);
    return { success: false, error: "Failed to add wish" };
  }
}

export async function likeWish(id: number) {
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const realIp = headersList.get("x-real-ip");

  // Get the first IP in the list if there are multiple, or fallback to localhost
  const ip = forwardedFor?.split(",")[0].trim() || realIp || "127.0.0.1";

  try {
    // Attempt to insert the IP into wish_likes.
    // This will throw an error if the unique constraint (wish_id, ip_address) is violated.
    await db.execute({
      sql: "INSERT INTO wish_likes (wish_id, ip_address) VALUES (?, ?)",
      args: [id, ip],
    });

    // If successful, increment the likes count on the wish
    await db.execute({
      sql: "UPDATE wishes SET likes = likes + 1 WHERE id = ?",
      args: [id],
    });

    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    // Check if the error is a unique constraint violation (Turso/SQLite typical error)
    if (
      error?.message?.includes("UNIQUE constraint failed") ||
      error?.code === "SQLITE_CONSTRAINT"
    ) {
      return { success: false, error: "You've already liked this wish! ❤️" };
    }

    console.error("Failed to like wish:", error);
    return { success: false, error: "Failed to like wish" };
  }
}
