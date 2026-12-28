import { BlobAccessError, put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getSession, isStaff } from "@/lib/authz";
import { PHOTO_TYPES, MAX_PHOTO_BYTES } from "@/lib/photos";
import { blobAuth, checkBlobSetup } from "@/lib/blob/setup";

/** Why the visitor can't upload a photo right now, or null if they can. */
async function uploadBlocker(): Promise<{ status: number; message: string } | null> {
  const session = await getSession();
  if (!session || session.user.status !== "ACTIVE") {
    return { status: 401, message: "Sign in to upload photos." };
  }
  if (!blobAuth().configured) {
    console.error("Photo upload refused: no Vercel Blob store is connected (BLOB_READ_WRITE_TOKEN and BLOB_STORE_ID are unset)");
    return {
      status: 503,
      message: "Photo uploads aren't set up on this site yet (no Vercel Blob store is connected).",
    };
  }
  return null;
}

/**
 * GET explains a refused upload in plain words for the photo picker.
 * GET ?check=1, for staff only, saves and deletes a tiny test file and reports
 * what Vercel says, so a broken Blob setup can be fixed without guessing.
 */
export async function GET(request: Request): Promise<NextResponse> {
  if (new URL(request.url).searchParams.get("check")) {
    if (!isStaff((await getSession())?.user.role)) {
      return NextResponse.json({ error: "Only staff can run the photo setup check." }, { status: 403 });
    }
    return NextResponse.json(await checkBlobSetup(), { headers: { "cache-control": "no-store" } });
  }
  const blocker = await uploadBlocker();
  return NextResponse.json(blocker ? { ready: false, reason: blocker.message } : { ready: true });
}

const SETUP_CHECK_HINT = "Staff can open /api/blob/upload?check=1 to see why.";

/**
 * Saves one bowl photo to the Blob store and returns its public URL. The photo
 * picker shrinks photos first, so they fit under Vercel's 4.5 MB request limit.
 */
export async function POST(request: Request): Promise<NextResponse> {
  const blocker = await uploadBlocker();
  if (blocker) return NextResponse.json({ error: blocker.message }, { status: blocker.status });

  let file: File;
  try {
    const entry = (await request.formData()).get("file");
    if (!(entry instanceof File)) throw new Error("no file");
    file = entry;
  } catch {
    return NextResponse.json({ error: "No photo was sent." }, { status: 400 });
  }
  if (!(PHOTO_TYPES as readonly string[]).includes(file.type)) {
    return NextResponse.json({ error: "Photos must be JPEG, PNG, WebP or GIF." }, { status: 415 });
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return NextResponse.json(
      { error: `That photo is too big. The limit is ${MAX_PHOTO_BYTES / 1024 / 1024} MB.` },
      { status: 413 }
    );
  }

  const name = (file.name || "photo").replace(/[^\w.-]+/g, "-").slice(-80) || "photo";
  try {
    const blob = await put(`bowls/${name}`, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
      token: blobAuth().token,
    });
    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("Photo upload to Vercel Blob failed:", error);
    const message =
      error instanceof BlobAccessError
        ? `Vercel refused this site's photo storage key, so the photo wasn't saved. ${SETUP_CHECK_HINT}`
        : `The photo couldn't be saved (${error instanceof Error ? error.message.replace(/^Vercel Blob:\s*/, "") : "unknown error"}). ${SETUP_CHECK_HINT}`;
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
