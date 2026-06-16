import type { Metadata } from "next";
import { Sidebar } from "@lustra/ui";
import { auth, signOut } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div className="min-h-screen flex bg-bg text-text">
      <Sidebar
        header={
          <span className="font-semibold text-gradient-silver tracking-tight">Lustra Admin</span>
        }
        sections={[
          {
            title: "Catalog",
            items: [
              { href: "/admin", label: "Designs" },
              { href: "/admin/categories", label: "Categories" },
            ],
          },
        ]}
        footer={
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted truncate">{session?.user?.email}</span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/admin/login" });
              }}
            >
              <button type="submit" className="text-xs text-muted hover:text-text transition-colors">
                Sign out
              </button>
            </form>
          </div>
        }
      />
      <main className="flex-1 px-8 py-8 max-w-6xl">{children}</main>
    </div>
  );
}
