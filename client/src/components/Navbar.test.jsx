
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

describe("Navbar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays the portfolio logo", () => {
    useAuth.mockReturnValue({
      user: null,
      signout: vi.fn(),
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.getByText("BP")).toBeInTheDocument();
  });

  it("displays all main navigation links", () => {
    useAuth.mockReturnValue({
      user: null,
      signout: vi.fn(),
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Services" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("displays Sign In and Sign Up when logged out", () => {
    useAuth.mockReturnValue({
      user: null,
      signout: vi.fn(),
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.getByRole("link", { name: "Sign In" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign Up" })).toBeInTheDocument();
  });

  it("displays Admin Contacts for an administrator", () => {
    useAuth.mockReturnValue({
      user: { name: "Admin", role: "admin" },
      signout: vi.fn(),
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.getByRole("link", { name: "Admin Contacts" })).toBeInTheDocument();
  });
});
