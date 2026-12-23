import { ZodError, type ZodType } from "zod";
import { AppError } from "@/lib/errors";

export function jsonOk(data: unknown, status = 200) {
  return Response.json({ success: true, data }, { status });
}

export function jsonError(error: AppError) {
  return Response.json(
    {
      success: false,
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    },
    { status: error.status },
  );
}

export function parseBody<T>(schema: ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new AppError("VALIDATION_ERROR", "Request validation failed", 400, issues(result.error));
  }
  return result.data;
}

function issues(error: ZodError) {
  return error.issues.map((issue) => ({
    path: issue.path.join(".") || "body",
    message: describe(issue),
  }));
}

/** Plain wording for the common schema failures. Custom messages from the schemas pass through. */
function describe(issue: ZodError["issues"][number]) {
  switch (issue.code) {
    case "too_small":
    case "too_big": {
      const small = issue.code === "too_small";
      const limit = Number(small ? issue.minimum : issue.maximum);
      if (small && limit === 1 && (issue.origin === "string" || issue.origin === "array")) return "is required";
      if (issue.origin === "string") return `must be ${small ? "at least" : "no more than"} ${limit} characters`;
      if (issue.origin === "array") return `must have ${small ? "at least" : "no more than"} ${limit} entries`;
      return `must be ${limit} or ${small ? "more" : "less"}`;
    }
    case "invalid_format":
      if (issue.path.at(-1) === "src") return "must be an uploaded image, or a path starting with /";
      if (issue.format === "url") return "must be a full web address, starting with https://";
      if (issue.format === "email") return "must be a valid email address";
      return "has characters or a format that isn't allowed";
    case "invalid_type":
      return "is missing or not the right kind of value";
    case "invalid_value":
      return "isn't one of the allowed options";
    default:
      return issue.message;
  }
}

export async function handle(work: () => Promise<Response>) {
  try {
    return await work();
  } catch (error) {
    if (error instanceof AppError) return jsonError(error);
    console.error(error);
    return jsonError(new AppError("INTERNAL_ERROR", "Something went wrong. Please try again.", 500));
  }
}
