export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "rohit.onl";
    return Response.redirect(url, 301);
  },
};
