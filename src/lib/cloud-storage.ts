"use server";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import type { RegistrationPayload } from "@/schemas";

export const uploadImage = async (file: File): Promise<string> => {
  const fileName = randomUUID();

  const result = await put(`upload-images/${fileName}`, file, { access: "private", contentType: file.type });

  return result.pathname;
};

export const saveValues = async (values: RegistrationPayload): Promise<void> => {
  const newData = {
    id: randomUUID(),
    ...values,
    createdAt: new Date().toISOString(),
  };

  await put(`users/${newData.id}.json`, JSON.stringify(newData), { access: "private", contentType: "application/json",});
};
