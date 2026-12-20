import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Navbar from "@/components/Navbar";
import { PreferencesProvider } from "@/lib/preferences";

describe("Portfolio preferences", () => {
  it("starts in Portuguese and light mode, and switches language and theme", () => {
    render(<PreferencesProvider><Navbar /></PreferencesProvider>);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.lang).toBe("pt-BR");
    fireEvent.click(screen.getByRole("button", { name: "Inglês" }));
    expect(document.documentElement.lang).toBe("en-US");
    expect(screen.getByRole("link", { name: "About me" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: "Brazilian Portuguese" }));
    expect(document.documentElement.lang).toBe("pt-BR");
    fireEvent.click(screen.getByRole("button", { name: "Ativar tema claro" }));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(screen.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toContain("wa.me");
  });
});
