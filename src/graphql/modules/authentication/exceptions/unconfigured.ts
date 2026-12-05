export class UnconfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UnconfiguredError";
  }
}
