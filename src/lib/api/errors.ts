import type { SpnApiErrorCode } from "@/type/spn-api"

const GENERIC_FALLBACK_MESSAGE = "An unexpected error occurred. Please try again."

export class DomainError extends Error {
  code: SpnApiErrorCode | "network_error"

  constructor(message: string, code: SpnApiErrorCode | "network_error") {
    super(message)
    this.name = "DomainError"
    this.code = code
  }
}

export function toErrorMessage(error: unknown): string {
  if (error instanceof DomainError) {
    return error.message
  }

  return GENERIC_FALLBACK_MESSAGE
}
