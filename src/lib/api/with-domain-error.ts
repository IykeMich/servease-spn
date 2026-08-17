import { toDomainError } from "@/lib/api/client"

// Wraps an API call so callers (TanStack Query mutations/queries) always
// see a DomainError with the server's verbatim message, never a raw
// HTTPError whose body has already been consumed by ky.
export function withDomainError<Args extends unknown[], Result>(
  apiCall: (...args: Args) => Promise<Result>,
): (...args: Args) => Promise<Result> {
  return async (...args: Args) => {
    try {
      return await apiCall(...args)
    } catch (error) {
      throw await toDomainError(error)
    }
  }
}
