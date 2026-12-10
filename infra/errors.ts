export class InternalServerError extends Error {
  action: string;
  status_code: number;

  constructor({
    cause,
    action,
    status_code,
  }: { cause?: unknown; action?: string; status_code?: number } = {}) {
    super("An internal server error occurred.", {
      cause: cause,
    });
    this.name = "InternalServerError";
    this.action =
      action ||
      "Please try again later or contact support if the problem persists.";
    this.status_code = status_code || 500;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.status_code,
    };
  }
}
