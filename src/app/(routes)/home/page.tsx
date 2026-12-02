import { auth } from "@clerk/nextjs/server";

export default async function HomePage() {
  await auth.protect();

  return <div></div>;
}
