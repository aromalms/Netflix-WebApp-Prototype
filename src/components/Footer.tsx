/**
 * Footer.tsx — Simple Netflix-style footer
 *
 * Provides basic footer information and links (decorative only).
 * Styled to match the dark theme of the application.
 */

export default function Footer() {
  return (
    <footer className="px-4 py-10 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 md:grid-cols-4">
          <div className="space-y-2">
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Audio Description</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Investor Relations</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Legal Notices</p>
          </div>
          <div className="space-y-2">
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Help Center</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Jobs</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Cookie Preferences</p>
          </div>
          <div className="space-y-2">
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Gift Cards</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Terms of Use</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Corporate Information</p>
          </div>
          <div className="space-y-2">
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Media Center</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Privacy</p>
            <p className="cursor-pointer hover:text-gray-300 transition-colors">Contact Us</p>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-600">
          © 2026 Netflix Web App. Built with Next.js, Tailwind CSS & Zustand.
        </p>
      </div>
    </footer>
  );
}
