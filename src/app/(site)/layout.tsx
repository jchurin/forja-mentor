import { getCurrentUser } from "@/auth/session";
import { AppShell } from "@/components/app-shell";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  // Con sesión iniciada, las páginas de contenido usan la misma navegación que el panel.
  if (user) {
    return (
      <AppShell user={user} variant="content" footer={<SiteFooter />}>
        {children}
      </AppShell>
    );
  }
  return (
    <>
      <SiteHeader />
      <main id="contenido">{children}</main>
      <SiteFooter />
    </>
  );
}
