import AdminShell from "./AdminShell";

export async function generateMetadata() {
  return { title: "لوحة التحكم | مكاوي للمفروشات الاسماعيلية", robots: { index: false, follow: false } };
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
