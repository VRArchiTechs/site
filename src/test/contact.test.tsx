import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactSection } from "@/components/site/ContactSection";

function draft(channel: string) {
  return new URL(screen.getByRole("link", { name: channel }).getAttribute("href")!);
}
describe("Contact", () => {
  it("allows either channel without requiring any details", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelectorAll("input,select,textarea")).toHaveLength(1);
    expect(screen.getByRole("textbox")).not.toBeRequired();
    expect(draft("WhatsApp").href).toBe("https://wa.me/919099951391");
    expect(draft("Email").protocol).toBe("mailto:");
    expect(draft("Email").searchParams.has("body")).toBe(false);
  });
  it("keeps the project reference editable and encodes drafts for both apps", () => {
    render(<ContactSection standalone reference="residence-03b" />);
    const textbox = screen.getByRole("textbox");
    expect(draft("WhatsApp").searchParams.get("text")).toContain("Residence 03B");
    const message = "ઘર & office + 2\nGandhinagar?";
    fireEvent.change(textbox, { target: { value: message } });
    expect(draft("WhatsApp").searchParams.get("text")).toBe(message);
    expect(draft("Email").searchParams.get("body")).toBe(message);
    fireEvent.change(textbox, { target: { value: "  " } });
    expect(draft("WhatsApp").search).toBe("");
  });
});
