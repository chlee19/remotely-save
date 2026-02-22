export default class AggregateError extends Error {
  errors: unknown[];

  constructor(errors: Iterable<unknown>, message = "") {
    const list = Array.from(errors);
    const fallbackMessage = list
      .map((err) =>
        err instanceof Error ? err.message : typeof err === "string" ? err : String(err)
      )
      .join("\n");
    super(message || fallbackMessage || "Multiple errors occurred");
    this.name = "AggregateError";
    this.errors = list;
  }
}
