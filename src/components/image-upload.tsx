"use client";

import { useState } from "react";
import { toast } from "sonner";
import { apiUrl, getAccessToken } from "@/lib/api-client";

export function ImageUploadField({
  name,
  required = false,
  initialUrl = "",
}: {
  name: string;
  required?: boolean;
  initialUrl?: string;
}) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);

  async function upload(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Images must be smaller than 5 MB.");
      return;
    }

    setUploading(true);
    try {
      const token = await getAccessToken();
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(`${apiUrl}/api/images`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body,
      });
      const result = (await response.json()) as { url?: string; message?: string };
      if (!response.ok || !result.url) throw new Error(result.message ?? "Image upload failed.");
      setUrl(result.url);
      toast.success("Image uploaded.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <input name={name} type="hidden" value={url} />
      <label className="upload-field">
        <span>{url ? "Image uploaded — choose another" : "Choose an image"}{required && !url ? " *" : ""}</span>
        <input accept="image/*" disabled={uploading} onChange={(event) => upload(event.target.files?.[0])} required={required && !url} type="file" />
      </label>
      {uploading && <small className="upload-hint">Uploading securely…</small>}
      {url && <small className="upload-hint">Image ready to save.</small>}
    </>
  );
}
