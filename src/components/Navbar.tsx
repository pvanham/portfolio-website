"use client";

/** Sticky navigation with a project inquiry as the primary action. */

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AssistantMark } from "@/components/AssistantMark";
import { CHAT_PANEL_ID, useChatUI } from "@/components/chat/ChatProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/utils";

const iconControlClass =
  "text-foreground hover:text-primary focus-visible:ring-ring relative z-20 inline-flex size-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const { isOpen: isChatOpen, toggle: toggleChat, prefetch } = useChatUI();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);
  const lastTapRef = useRef(0);

  const runTap = (action: () => void) => {
    const now = Date.now();
    if (now - lastTapRef.current < 450) return;
    lastTapRef.current = now;
    action();
  };

  const tapHandlers = (action: () => void) => ({
    onPointerUp: (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === "mouse") return;
      runTap(action);
    },
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      runTap(action);
    },
  });

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50">
      <div
        aria-hidden="true"
        className="border-border/70 bg-background/80 pointer-events-none absolute inset-0 border-b backdrop-blur-md"
      />
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-2 py-1.5 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="font-display text-foreground hover:text-primary relative z-10 max-w-[55%] shrink truncate text-xl tracking-tight transition-colors"
          onClick={closeMenu}
        >
          Parker Van Ham
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "transition-colors",
                isActive(link.href)
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-20 flex shrink-0 items-center">
          <ButtonLink href="/contact" className="mr-1 hidden sm:inline-flex">
            Start a project
          </ButtonLink>
          <ButtonLink
            href="/contact"
            className="mr-0.5 px-4 py-2 text-xs sm:hidden"
            onClick={closeMenu}
          >
            Contact
          </ButtonLink>
          <button
            type="button"
            {...tapHandlers(toggleChat)}
            onPointerEnter={prefetch}
            onFocus={prefetch}
            className={iconControlClass}
            aria-label={
              isChatOpen ? "Close the assistant" : "Ask about a project"
            }
            aria-expanded={isChatOpen}
            aria-controls={CHAT_PANEL_ID}
          >
            <AssistantMark className="size-6" />
          </button>

          <button
            type="button"
            {...tapHandlers(() => setIsMenuOpen((open) => !open))}
            className={cn(iconControlClass, "md:hidden")}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMenuOpen ? (
              <X size={22} className="pointer-events-none" />
            ) : (
              <Menu size={22} className="pointer-events-none" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          className="border-border bg-background relative z-30 mx-auto flex max-w-6xl flex-col gap-1 border-t px-4 py-3 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "touch-manipulation rounded-md px-2 py-3 transition-colors",
                isActive(link.href)
                  ? "text-primary font-semibold"
                  : "text-foreground hover:text-primary",
              )}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href="/contact" className="mt-2 w-full" onClick={closeMenu}>
            Start a project
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
