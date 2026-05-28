import { NextResponse } from "next/server";

import { createRepositoryUploadUrl } from "@/server/storage";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No repository ZIP provided." }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith(".zip")) {
      return NextResponse.json({ error: "Only ZIP uploads are supported." }, { status: 400 });
    }

    return NextResponse.json({
      uploadId: crypto.randomUUID(),
      fileName: file.name,
      size: file.size,
      signedUploadUrl: await createRepositoryUploadUrl({
        key: `repositories/${crypto.randomUUID()}-${file.name}`,
        contentType: file.type || "application/zip",
      }),
      status: "accepted",
    });
  } catch {
    return NextResponse.json(
      { error: "Upload failed. Check the archive and try again." },
      { status: 400 },
    );
  }
}
