import { auth } from "@clerk/nextjs/server";

export default async function FolderPage({
  params,
}: {
  params: Promise<{ folderId: string }>;
}) {
  await auth.protect();

  const { folderId } = await params;

  return <div>Folder: {folderId}</div>;
}
