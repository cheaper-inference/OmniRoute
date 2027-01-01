/** Local retrieval failures are request-scoped. Never include prompts or block IDs. */
export class ArchiveRetrievalError extends Error {
  readonly code = "archive_retrieval_error";
  constructor() {
    super("The gateway could not complete archive retrieval");
  }
}
