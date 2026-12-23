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
    message: issue.message,
  }));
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
