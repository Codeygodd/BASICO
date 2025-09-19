export async function HEAD() {
  // Simple ping endpoint for speed testing
  return new Response(null, {
    status: 200,
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  })
}

export async function GET() {
  return HEAD()
}
