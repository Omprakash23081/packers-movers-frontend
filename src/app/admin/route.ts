// Keep query parameters and form submissions off the external login URL.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: "https://adminssd.netlify.app/",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
