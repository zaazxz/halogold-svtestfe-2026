import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

// Mock next/navigation
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    back: jest.fn(),
  }),
}));

// Mock the Zustand store
const mockLogin = jest.fn();
jest.mock("@/shared/store/useAppStore", () => ({
  useAppStore: (selector: (state: { login: typeof mockLogin }) => unknown) =>
    selector({ login: mockLogin }),
}));

// Mock dummyApi
const mockPostLogin = jest.fn();
jest.mock("@/shared/lib/dummyApi", () => ({
  postLogin: (...args: any[]) => mockPostLogin(...args),
}));

describe("LoginForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders email and password fields", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    render(<LoginForm />);
    expect(screen.getByRole("button", { name: /masuk/i })).toBeInTheDocument();
  });

  it("shows validation error for invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.type(screen.getByLabelText(/password/i), "123456");
    await user.click(screen.getByRole("button", { name: /masuk/i }));

    expect(
      await screen.findByText(/format email tidak valid/i)
    ).toBeInTheDocument();
    expect(mockPostLogin).not.toHaveBeenCalled();
  });

  it("shows validation error for short password", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "test@email.com");
    await user.type(screen.getByLabelText(/password/i), "123");
    await user.click(screen.getByRole("button", { name: /masuk/i }));

    expect(
      await screen.findByText(/password minimal 6 karakter/i)
    ).toBeInTheDocument();
    expect(mockPostLogin).not.toHaveBeenCalled();
  });

  it("shows error when login fails", async () => {
    mockPostLogin.mockRejectedValueOnce(new Error("Gagal masuk"));
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "test@email.com");
    await user.type(screen.getByLabelText(/password/i), "123456");
    await user.click(screen.getByRole("button", { name: /masuk/i }));

    expect(await screen.findByText(/gagal masuk/i)).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("calls login and redirects on valid submission", async () => {
    mockPostLogin.mockResolvedValueOnce({
      user: { name: "Ahmad Fauzi", email: "test@email.com" },
    });
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "test@email.com");
    await user.type(screen.getByLabelText(/password/i), "123456");
    await user.click(screen.getByRole("button", { name: /masuk/i }));

    expect(mockPostLogin).toHaveBeenCalledWith("test@email.com", "123456");
    expect(mockLogin).toHaveBeenCalledWith("Ahmad Fauzi", "test@email.com");
    expect(mockPush).toHaveBeenCalledWith("/dashboard");
  });
});
