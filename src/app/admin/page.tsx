import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";
export const metadata: Metadata = { title: "Panel obsługi", robots: { index: false } };
export default function Page() {
  return (
    <section className="scene wrap">
      <div className="letterbox" aria-hidden />
      <h1 className="scene-title">Za <em>kulisami</em></h1>
      <p className="lead" style={{ marginBottom: 30 }}>Edycja menu i rezerwacje z telefonu.
        Dodaj tę stronę do ekranu głównego, a działa jak aplikacja.</p>
      <AdminPanel />
    </section>
  );
}
