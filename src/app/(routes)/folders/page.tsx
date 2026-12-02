import { auth } from "@clerk/nextjs/server";

export default async function FoldersPage() {
  await auth.protect();

  return <div>Folders Page</div>;
}
