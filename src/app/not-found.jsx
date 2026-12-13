import Link from "next/link";

export const metadata = {
  title: "Page not found | Ashraf Elgezery",
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <p className="text-6xl sm:text-7xl font-bold text-accent mb-4">404</p>
      <h1 className="text-2xl sm:text-3xl font-bold mb-3">Page not found</h1>
      <p className="text-gray-300 max-w-md mb-8">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#515151] hover:bg-[#393939] font-semibold rounded-full text-white transition focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Back to home
      </Link>
    </section>
  );
}
