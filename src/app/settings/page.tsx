"use client";

import * as React from "react";
import { Camera, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [tab, setTab] = React.useState("Profile");
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [confirm, setConfirm] = React.useState("");
  const [saved, setSaved] = React.useState(false);
  const user = session?.user;
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[220px_1fr]">
          <aside className="h-fit rounded-xl border border-[var(--color-border)] bg-white p-3">{["Profile", "Account", "Notifications", "Billing"].map((item) => <button key={item} onClick={() => setTab(item)} className={`block w-full rounded-md px-4 py-3 text-left text-sm ${tab === item ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]" : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]"}`}>{item}</button>)}</aside>
          <section className="rounded-xl border border-[var(--color-border)] bg-white p-7">
            <h1 className="text-h2">{tab}</h1>
            {tab === "Profile" ? <div className="mt-6 grid max-w-xl gap-5"><button className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg-secondary)]"><Camera /></button><Input label="Display Name" defaultValue={user?.name || ""} /><Input label="Username" defaultValue={user?.username || ""} /><Textarea label="Bio" maxLength={200} /><Button className="w-fit" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 1800); }}>{saved ? "Saved locally" : "Save changes"}</Button><p className="text-xs text-[var(--color-text-muted)]">Profile editing UI is ready. Database saving is the next backend step.</p></div> : null}
            {tab === "Account" ? <div className="mt-6 grid max-w-xl gap-4"><p className="text-sm text-[var(--color-text-secondary)]">Email: {user?.email || "No email on account"}</p><p className="text-sm text-[var(--color-text-secondary)]">Role: {user?.role === "CREATOR" ? "Creator" : "Portfolio builder"}</p><Button variant="outline" className="w-fit" onClick={() => (window.location.href = "/become-creator")}>Creator access</Button><button onClick={() => setDeleteOpen(true)} className="mt-6 flex w-fit items-center gap-2 text-sm font-semibold text-[var(--color-error)]"><Trash2 className="h-4 w-4" /> Delete account</button></div> : null}
            {tab === "Notifications" ? <div className="mt-6 grid gap-4">{["Email me when my template gets reviewed", "Email me when someone reviews my template", "Weekly portfolio view stats"].map((item) => <label key={item} className="flex items-center justify-between rounded-md border border-[var(--color-border)] p-4 text-sm"><span>{item}</span><input type="checkbox" defaultChecked /></label>)}<Button className="w-fit" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 1800); }}>{saved ? "Saved locally" : "Save preferences"}</Button></div> : null}
            {tab === "Billing" ? <div className="mt-6 rounded-xl border border-[var(--color-border)] p-6"><span className="rounded-full bg-[var(--color-bg-tertiary)] px-3 py-1 text-sm">Free</span><h2 className="mt-4 text-h3">Pro plan</h2><p className="mt-2 text-sm text-[var(--color-text-muted)]">Remove badge, custom domain, and premium templates.</p><Button className="mt-5">Join waitlist</Button></div> : null}
          </section>
        </div>
      </main>
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete account" size="sm"><p className="text-sm text-[var(--color-text-secondary)]">Type DELETE to confirm. Accounts enter a 30-day grace period before permanent deletion.</p><Input className="mt-4" value={confirm} onChange={(e) => setConfirm(e.target.value)} /><Button className="mt-4" variant="danger" disabled={confirm !== "DELETE"}>Delete account</Button></Modal>
    </>
  );
}
