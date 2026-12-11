export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.pathname === "/feed.xml" ||
      (["/feed", "/feed/"].includes(url.pathname) &&
        url.searchParams.get("type") === "rss")
    ) {
      url.pathname = "/feed/";
      url.search = "";
      return Response.redirect(url, 301);
    }

    if (url.pathname === "/feed") {
      return new Response(null, {
        status: 301,
        headers: { Location: "/feed/" + url.search },
      });
    }

    const response = await env.ASSETS.fetch(request);
    if (url.pathname === "/feed/" && response.ok) {
      const feed = new Response(response.body, response);
      feed.headers.set("Content-Type", "application/atom+xml; charset=UTF-8");
      return feed;
    }
    return response;
  },
};
