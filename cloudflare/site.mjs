export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.origin !== "https://jmsapps.com") {
      return Response.redirect("https://jmsapps.com" + url.pathname + url.search, 301);
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    // Fetch only public project files, without visitor headers or query parameters.
    const source = "https://justin1491.github.io/jms-privacy-policies" + url.pathname;
    const response = await fetch(source, { method: request.method, redirect: "manual" });
    const location = response.headers.get("Location");
    if (location && new URL(location, source).href === source + "/") {
      url.pathname += "/";
      return Response.redirect(url.href, 301);
    }
    return response;
  }
};
