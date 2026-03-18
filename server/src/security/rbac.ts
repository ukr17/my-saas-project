export type Role = "ADMIN" | "MEMBER";

export function assertRole(input: { role?: Role }, required: Role): void {
  if (!input.role) throw new Error("Missing role");
  if (required === "ADMIN" && input.role !== "ADMIN") {
    throw new Error("Forbidden");
  }
}

