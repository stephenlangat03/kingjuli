import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

// Simple admin authentication check
function checkAdminAuth() {
  // In production, use proper authentication
  // For now, we'll use a simple check
  return true;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  // Check auth
  if (!checkAdminAuth()) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-purple-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/admin" className="text-xl font-bold">
                KingJulied Admin
              </Link>
              <nav className="hidden md:flex space-x-4">
                <Link
                  href="/admin"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-purple-800 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin/products"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-purple-800 transition-colors"
                >
                  Products
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                target="_blank"
                className="text-sm hover:text-purple-300 transition-colors"
              >
                View Store
              </Link>
              <div className="text-sm">
                Admin
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-purple-900 text-white">
        <nav className="px-4 py-3 space-y-2">
          <Link
            href="/admin"
            className="block px-3 py-2 rounded-md hover:bg-purple-800"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/products"
            className="block px-3 py-2 rounded-md hover:bg-purple-800"
          >
            Products
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
