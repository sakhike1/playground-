import { useId, useRef, useState } from "react";
import { Modal } from "./components/Modal";
import { Tabs, type TabItem } from "./components/Tabs";
import { Disclosure } from "./components/Disclosure";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs as ShadcnTabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalTitleId = useId();

  const tabs: TabItem[] = [
    { id: "profile", label: "Profile", content: <p>Profile panel content.</p> },
    { id: "settings", label: "Settings", content: <p>Settings panel content.</p> },
    { id: "billing", label: "Billing", content: <p>Billing panel content.</p> },
  ];

  return (
    <main className="app">
      <h1>ARIA Playground</h1>
      <p className="intro">
        Hand-built components (top) vs shadcn/ui + Radix (bottom). Test everything
        keyboard-only: Tab, Shift+Tab, Escape, arrow keys, Home, End.
      </p>

      <section>
        <h2>Hand-built: Modal Dialog</h2>
        <button ref={openButtonRef} type="button" onClick={() => setIsModalOpen(true)}>
          Open dialog
        </button>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          titleId={modalTitleId}
          title="Example dialog"
        >
          <p>Focus is trapped here. Tab and Shift+Tab cycle within this dialog.</p>
          <input type="text" placeholder="Some input" />
        </Modal>
      </section>

      <section>
        <h2>Hand-built: Tabs</h2>
        <Tabs tabs={tabs} idPrefix="demo" />
      </section>

      <section>
        <h2>Hand-built: Disclosure</h2>
        <Disclosure summary="What is this?">
          <p>This is the disclosure&apos;s hidden content, revealed on toggle.</p>
        </Disclosure>
      </section>

      <hr className="divider" />

      <section>
        <h2>shadcn/ui: Dialog</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open shadcn dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>shadcn dialog</DialogTitle>
              <DialogDescription>
                Radix handles focus trap, scroll lock, portal rendering, and focus
                restoration. Compare keyboard behavior with the hand-built modal above.
              </DialogDescription>
            </DialogHeader>
            <input
              type="text"
              placeholder="Some input"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </DialogContent>
        </Dialog>
      </section>

      <section>
        <h2>shadcn/ui: Tabs</h2>
        <ShadcnTabs defaultValue="profile" className="max-w-md">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="profile">Profile panel content.</TabsContent>
          <TabsContent value="settings">Settings panel content.</TabsContent>
          <TabsContent value="billing">Billing panel content.</TabsContent>
        </ShadcnTabs>
      </section>
    </main>
  );
}
