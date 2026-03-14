import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the Discord module
vi.mock("./_core/discord", () => ({
  sendToDiscord: vi.fn().mockResolvedValue(undefined),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "sample-user",
    email: "sample@example.com",
    name: "Sample User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return ctx;
}

describe("auth.submitCredentials", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("accepts valid username and password", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.submitCredentials({
      username: "testuser",
      password: "testpassword123",
    });

    expect(result).toEqual({ success: true });
  });

  it("rejects empty username", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.submitCredentials({
        username: "",
        password: "testpassword123",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("rejects empty password", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.submitCredentials({
        username: "testuser",
        password: "",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("rejects username longer than 255 characters", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    const longUsername = "a".repeat(256);

    try {
      await caller.auth.submitCredentials({
        username: longUsername,
        password: "testpassword123",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("rejects password longer than 1024 characters", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    const longPassword = "a".repeat(1025);

    try {
      await caller.auth.submitCredentials({
        username: "testuser",
        password: longPassword,
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("always returns success even if Discord webhook fails", async () => {
    const { sendToDiscord } = await import("./_core/discord");
    vi.mocked(sendToDiscord).mockRejectedValueOnce(
      new Error("Discord webhook failed")
    );

    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.submitCredentials({
      username: "testuser",
      password: "testpassword123",
    });

    expect(result).toEqual({ success: true });
  });
});
