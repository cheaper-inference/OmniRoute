// Preloaded into src/mitm/server.cjs by tests, so that no proxy request leaves the machine:
// DNS answers a documentation address (RFC 5737), and the HTTPS request to the agent's own
// provider goes to the fake provider on 127.0.0.1.
const dns = require("node:dns");
const http = require("node:http");
const https = require("node:https");

dns.Resolver.prototype.resolve4 = (_host, callback) =>
  process.nextTick(callback, null, ["192.0.2.1"]);

https.request = ({ path, method, headers }, callback) =>
  http.request(
    { host: "127.0.0.1", port: Number(process.env.TEST_PROVIDER_PORT), path, method, headers },
    callback
  );
