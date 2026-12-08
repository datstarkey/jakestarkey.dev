export default {
  fetch(request) {
    const url = new URL(request.url)
    url.hostname = 'jakestarkey.dev'
    return Response.redirect(url.toString(), 301)
  },
}
