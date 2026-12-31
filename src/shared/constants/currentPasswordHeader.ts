/**
 * Current management password for a request whose body is not JSON (a database upload). The value
 * is percent-encoded, because a header only carries ASCII.
 */
export const CURRENT_PASSWORD_HEADER = "x-omniroute-current-password";
