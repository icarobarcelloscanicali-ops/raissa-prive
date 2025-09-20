export async function handler(event, context) {
  const { videoId } = JSON.parse(event.body)

  const signedUrl = `https://cdn.exemplo.com/private/${videoId}?token=FAKE123`

  return {
    statusCode: 200,
    body: JSON.stringify({ url: signedUrl })
  }
}