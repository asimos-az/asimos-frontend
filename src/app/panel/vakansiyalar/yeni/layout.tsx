import { CompanyOnly } from "@/components/panel-context";

/** Məzmun yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export default function NewPostLayout({ children }: { children: React.ReactNode }) {
  return <CompanyOnly title="Yeni vakansiya">{children}</CompanyOnly>;
}
