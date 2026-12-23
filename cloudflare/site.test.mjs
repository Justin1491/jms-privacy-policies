import assert from "node:assert/strict";
import test from "node:test";
import site from "./site.mjs";

test("serve the GitHub project and keep navigation on the branded domain", async (t) => {
  const origin = "https://justin1491.github.io/jms-privacy-policies";
  const homepage = "https://jmsapps.com";
  const get = (url, options) => site.fetch(new Request(url, options));
  const upstream = t.mock.method(globalThis, "fetch", (url, options) => {
    assert.deepEqual(options, { method: "GET", redirect: "manual" });
    if (url === origin + "/support") return Response.redirect(url + "/", 301);
    assert.equal(url, origin + "/apps/upday/");
    return new Response("UpDay");
  });

  const www = await get("http://www.jmsapps.com/support/?ref=app");
  assert.equal(www.headers.get("Location"), homepage + "/support/?ref=app");
  assert.equal((await get(homepage, { method: "POST" })).status, 405);
  assert.equal(upstream.mock.callCount(), 0);

  const support = await get(homepage + "/support?ref=app");
  assert.equal(support.headers.get("Location"), homepage + "/support/?ref=app");
  const policy = await get(homepage + "/apps/upday/?ref=app", { headers: { Cookie: "test=1" } });
  assert.equal(await policy.text(), "UpDay");
});
