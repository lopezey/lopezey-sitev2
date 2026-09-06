import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main
        id="main"
        className="mx-auto flex max-w-[1180px] flex-1 flex-col justify-center px-5 py-32 sm:px-8"
      >
        <p className="text-faint font-mono text-sm">404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tighter sm:text-6xl">
          That page does not exist.
        </h1>
        <Link
          href="/"
          className="border-line-strong hover:border-accent hover:text-accent-text mt-10 inline-flex w-fit items-center rounded-full border px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-150"
        >
          Back home
        </Link>
      </main>
      <Footer />
    </>
  );
}
