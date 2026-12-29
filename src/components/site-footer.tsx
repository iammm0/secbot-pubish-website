import type { SiteMessages } from "@/src/i18n/messages";

type SiteFooterProps = {
  messages: SiteMessages;
};

export function SiteFooter({ messages }: SiteFooterProps) {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-7 text-center text-xs text-[var(--muted)] sm:flex-row sm:text-left">
        <p>{messages.footer.warning}</p>
        <p className="font-mono text-[var(--muted-soft)]">&copy; {new Date().getFullYear()} SecBot</p>
      </div>
    </footer>
  );
}
