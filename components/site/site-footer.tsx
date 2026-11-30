import { site } from "@/lib/site";

// Cached at build time; the year updates on the next deploy.
const getCopyrightYear = async () => {
  "use cache";
  return new Date().getFullYear();
};

export const SiteFooter = async () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-300 flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
      <p>
        © {await getCopyrightYear()} {site.name}
      </p>
      <p>Built with Next.js and TypeScript.</p>
    </div>
  </footer>
);
