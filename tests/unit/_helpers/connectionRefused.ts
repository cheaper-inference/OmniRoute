/** The error that fetch() throws when nothing listens at the address. */
export function connectionRefused() {
  const cause = Object.assign(new Error("connect ECONNREFUSED 127.0.0.1:20128"), {
    code: "ECONNREFUSED",
    syscall: "connect",
  });
  return Object.assign(new TypeError("fetch failed"), { cause });
}
