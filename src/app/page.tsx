import {
  ArrowRight,
  FileText,
  Folder,
  FolderOpen,
  Plus,
  Command,
  Search,
  ChevronRight,
  PanelLeft,
  Layers,
} from "lucide-react";
import { Suspense } from "react";
import { Show, SignInButton, SignOutButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import Button from "@/components/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#18181b] text-[#d4d4d8]">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 border-x border-x-zinc-800">
          <p className="text-2xl font-semibold tracking-tight">Ouro</p>

          <nav className="flex items-center gap-6">
            <Suspense>
              <Show when={"signed-in"}>
                <Link href="/home">
                  <Button variant="link" size="sm">
                    Home
                  </Button>
                </Link>
                <SignOutButton>
                  <Button variant="destructive" size="sm">
                    Sign Out
                  </Button>
                </SignOutButton>
              </Show>
              <Show when={"signed-out"}>
                <SignInButton mode="modal" forceRedirectUrl={"/home"}>
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal" forceRedirectUrl={"/home"}>
                  <Button variant="default" size="sm" className="group">
                    Get Started{" "}
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-0.5 transform-all ease-out duration-300"
                    />
                  </Button>
                </SignUpButton>
              </Show>
            </Suspense>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl border-x border-zinc-800">
        <section className="relative overflow-hidden px-6 pb-24 pt-28 md:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(#27272a 1px, transparent 1px),
                linear-gradient(90deg, #27272a 1px, transparent 1px)
              `,
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 75%)",
            }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 border border-zinc-700 bg-[#18181b] px-3 py-1.5 text-xs text-zinc-400">
              <span className="size-1.5 rounded-full bg-zinc-400" />A simpler
              way to stay organized.
            </div>

            <h1 className="text-5xl font-medium leading-[1.1] tracking-[-0.06em] sm:text-6xl md:text-8xl">
              A little more clarity.
              <br />
              <span className="text-zinc-500">A lot less clutter.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-zinc-400 md:text-lg">
              A minimal workspace for your thoughts, notes, and ideas. Create
              files, organize folders, and focus on what matters.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Suspense>
                <Show when={"signed-out"}>
                  <SignInButton mode="modal" forceRedirectUrl={"/home"}>
                    <Button variant="default" className="group">
                      Start Writing{" "}
                      <ArrowRight
                        size={12}
                        className="group-hover:translate-x-0.5 transform-all ease-out duration-300"
                      />
                    </Button>
                  </SignInButton>
                </Show>
                <Show when={"signed-in"}>
                  <Link href="/home">
                    <Button variant="outline">Dashboard</Button>
                  </Link>
                </Show>
              </Suspense>

              <a href="#features">
                <Button variant="outline">Explore Features</Button>
              </a>
            </div>
          </div>
        </section>
        <section className="px-5 pb-20 md:px-16">
          <div className="overflow-hidden border border-zinc-700 bg-[#18181b]">
            <div className="flex h-12 items-center justify-between border-b border-zinc-800 px-4">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-zinc-600" />
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="size-2.5 rounded-full bg-zinc-800" />
              </div>

              <span className="text-xs text-zinc-500">Your workspace</span>

              <PanelLeft size={15} className="text-zinc-500" />
            </div>

            <div className="flex min-h-105">
              <aside className="hidden w-60 shrink-0 border-r border-zinc-800 p-4 md:block">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-medium">Workspace</span>
                  <Plus size={16} className="text-zinc-500" />
                </div>

                <div className="mb-8 flex items-center gap-2 border border-zinc-800 px-3 py-2 text-xs text-zinc-500">
                  <Search size={14} />
                  Search anything...
                  <Command size={12} className="ml-auto" />
                </div>

                <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-zinc-500">
                  Your files
                </p>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 px-2 py-2">
                    <ChevronRight size={12} />
                    <Folder size={16} strokeWidth={1.5} />
                    Personal
                  </div>

                  <div className="flex items-center gap-2 px-2 py-2">
                    <ChevronRight size={12} className="rotate-90" />
                    <FolderOpen size={16} strokeWidth={1.5} />
                    Projects
                  </div>

                  <div className="ml-5 flex items-center gap-2 border-l border-zinc-600 bg-zinc-800 px-3 py-2">
                    <FileText size={15} strokeWidth={1.5} />
                    Getting started
                  </div>

                  <div className="ml-5 flex items-center gap-2 px-3 py-2 text-zinc-500">
                    <FileText size={15} strokeWidth={1.5} />
                    Ideas
                  </div>

                  <div className="flex items-center gap-2 px-2 py-2">
                    <ChevronRight size={12} />
                    <Folder size={16} strokeWidth={1.5} />
                    Resources
                  </div>
                </div>
              </aside>

              <div className="min-w-0 flex-1">
                <div className="flex h-12 items-center gap-2 border-b border-zinc-800 px-5 text-xs text-zinc-500">
                  <Folder size={14} />
                  Projects
                  <ChevronRight size={12} />
                  <span className="text-zinc-300">Getting started</span>
                </div>

                <div className="mx-auto max-w-2xl px-8 py-12 md:px-14">
                  <p className="mb-4 font-mono text-xs text-zinc-500">
                    YOUR FIRST NOTE
                  </p>

                  <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    Getting started.
                  </h2>

                  <p className="mt-5 text-sm leading-7 text-zinc-400">
                    Every great idea starts somewhere. This is your space to
                    capture thoughts, make plans, and turn ideas into something
                    meaningful.
                  </p>

                  <h3 className="mb-4 mt-8 text-lg font-medium">
                    A few things to try
                  </h3>

                  <div className="space-y-3 text-sm text-zinc-400">
                    {[
                      "Create your first note",
                      "Organize your files into folders",
                      "Make space for your next big idea",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="size-3.5 shrink-0 border border-zinc-600" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-l-2 border-zinc-600 py-1 pl-4 text-sm italic text-zinc-500">
                    Less noise. More room to think.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2.5 font-mono text-[10px] text-zinc-500">
              <span>Ouro / Workspace</span>
              <span>All changes saved</span>
            </div>
          </div>

          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            Designed to get out of your way.
          </p>
        </section>

        <section id="features" className="border-t border-zinc-800">
          <div className="px-8 py-14 md:px-14">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
              01 / The essentials
            </p>

            <h2 className="max-w-xl text-3xl font-medium tracking-tight md:text-5xl">
              Everything you need.
              <br />
              <span className="text-zinc-500">Nothing you don't.</span>
            </h2>
          </div>

          <div className="grid divide-y divide-zinc-800 border-t border-zinc-800 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                icon: FileText,
                number: "01",
                title: "Write freely.",
                description:
                  "Capture quick thoughts, detailed notes, and everything in between with a clean, distraction-free editor.",
              },
              {
                icon: Folder,
                number: "02",
                title: "Stay organized.",
                description:
                  "Create files and nested folders. Give every thought a place without complicating your workflow.",
              },
              {
                icon: Layers,
                number: "03",
                title: "Make it yours.",
                description:
                  "Build a personal workspace that adapts to the way you think, work, and create.",
              },
            ].map((feature) => (
              <div
                key={feature.number}
                className="group p-8 transition-colors hover:bg-zinc-800/30 md:p-10"
              >
                <div className="mb-12 flex items-center justify-between">
                  <feature.icon size={28} strokeWidth={1.25} />

                  <span className="font-mono text-xs text-zinc-600">
                    /{feature.number}
                  </span>
                </div>

                <h3 className="text-xl font-medium tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-800 px-6 py-24 text-center">
          <Layers
            size={32}
            strokeWidth={1.25}
            className="mx-auto mb-7 text-zinc-400"
          />

          <h2 className="text-4xl font-medium tracking-tight md:text-6xl">
            Make room for ideas.
          </h2>

          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400">
            Your thoughts deserve a place of their own.
            <br />
            Start with a blank page and see where it takes you.
          </p>

          <Suspense>
            <Show when={"signed-out"}>
              <SignInButton mode="modal" forceRedirectUrl={"/home"}>
                <Button variant="default" className="mx-auto mt-8">
                  Create Your Workspace
                </Button>
              </SignInButton>
            </Show>
            <Show when={"signed-in"}>
              <Link href="/home">
                <Button variant="outline" className="mt-8">
                  Dashboard
                </Button>
              </Link>
            </Show>
          </Suspense>
        </section>
      </main>

      <footer className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row border-x border-x-zinc-800">
          <span className="font-semibold tracking-tight">Ouro</span>

          <p className="text-xs text-zinc-500">A little more space to think</p>
        </div>
      </footer>
    </div>
  );
}
