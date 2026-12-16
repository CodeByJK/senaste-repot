export function isGitHubRepo(value: unknown): value is {
  name: string;
  pushed_at: string;
} {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "pushed_at" in value &&
    typeof value.name === "string" &&
    typeof value.pushed_at === "string"
  );
}