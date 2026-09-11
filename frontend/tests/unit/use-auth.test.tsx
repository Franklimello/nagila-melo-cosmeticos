import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider, useAuth } from "@/hooks/use-auth";
import type { UserDTO } from "@/types/user";

// vi.mock calls are hoisted above these imports by Vitest, so @/hooks/use-auth
// (and its transitive dependencies below) always sees the mocked versions.
const mockOnAuthStateChanged = vi.fn();
vi.mock("firebase/auth", () => ({
  onAuthStateChanged: (...args: unknown[]) => mockOnAuthStateChanged(...args),
}));

const mockGetFirebaseAuth = vi.fn();
const mockSignInWithGoogle = vi.fn();
const mockSignOutUser = vi.fn();
vi.mock("@/lib/firebase", () => ({
  isFirebaseConfigured: () => true,
  getFirebaseAuth: () => mockGetFirebaseAuth(),
  signInWithGoogle: () => mockSignInWithGoogle(),
  signOutUser: () => mockSignOutUser(),
}));

const mockGetMe = vi.fn();
vi.mock("@/services/user.service", () => ({
  userService: { getMe: () => mockGetMe() },
}));

const fakeUser: UserDTO = {
  id: "1",
  email: "ana@example.com",
  name: "Ana Beatriz",
  avatarUrl: null,
  phone: null,
  cpf: null,
  role: "CUSTOMER",
  status: "ACTIVE",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

function TestConsumer() {
  const { user, loading, signIn, signOut } = useAuth();

  return (
    <div>
      <span data-testid="loading">{String(loading)}</span>
      <span data-testid="user">{user ? user.email : "none"}</span>
      <button onClick={() => void signIn()}>entrar</button>
      <button onClick={() => void signOut()}>sair</button>
    </div>
  );
}

describe("AuthProvider / useAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetFirebaseAuth.mockReturnValue({});
  });

  it("resolves to logged-out state when there is no Firebase session", async () => {
    mockOnAuthStateChanged.mockImplementation((_auth, callback: (u: unknown) => void) => {
      callback(null);
      return () => {};
    });

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("loading")).toHaveTextContent("false"));
    expect(screen.getByTestId("user")).toHaveTextContent("none");
    expect(mockGetMe).not.toHaveBeenCalled();
  });

  it("fetches the internal profile from the backend when a Firebase session exists", async () => {
    mockGetMe.mockResolvedValue(fakeUser);
    mockOnAuthStateChanged.mockImplementation((_auth, callback: (u: unknown) => void) => {
      callback({ uid: "firebase-uid-1" });
      return () => {};
    });

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("user")).toHaveTextContent(fakeUser.email));
    expect(mockGetMe).toHaveBeenCalledTimes(1);
  });

  it("never trusts the Firebase user object alone — always resolves the role via the backend", async () => {
    // The Firebase user carries no role at all; role must come from GET /api/auth/me.
    mockGetMe.mockResolvedValue({ ...fakeUser, role: "ADMIN" });
    mockOnAuthStateChanged.mockImplementation((_auth, callback: (u: unknown) => void) => {
      callback({ uid: "firebase-uid-1" });
      return () => {};
    });

    function RoleConsumer() {
      const { user } = useAuth();
      return <span data-testid="role">{user?.role ?? "none"}</span>;
    }

    render(
      <AuthProvider>
        <RoleConsumer />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("role")).toHaveTextContent("ADMIN"));
  });

  it("calls signInWithGoogle when signIn is invoked", async () => {
    mockOnAuthStateChanged.mockImplementation((_auth, callback: (u: unknown) => void) => {
      callback(null);
      return () => {};
    });
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("loading")).toHaveTextContent("false"));
    await user.click(screen.getByText("entrar"));

    expect(mockSignInWithGoogle).toHaveBeenCalledTimes(1);
  });

  it("calls signOutUser and clears the user when signOut is invoked", async () => {
    mockGetMe.mockResolvedValue(fakeUser);
    mockOnAuthStateChanged.mockImplementation((_auth, callback: (u: unknown) => void) => {
      callback({ uid: "firebase-uid-1" });
      return () => {};
    });
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("user")).toHaveTextContent(fakeUser.email));
    await user.click(screen.getByText("sair"));

    expect(mockSignOutUser).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.getByTestId("user")).toHaveTextContent("none"));
  });
});
