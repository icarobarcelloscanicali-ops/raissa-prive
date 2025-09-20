export async function handler(event, context) {
  const payload = JSON.parse(event.body)

  if (payload.type === "payment_success") {
    return {
      statusCode: 200,
      body: JSON.stringify({ access: true })
    }
  }

  return { statusCode: 400, body: "Evento não reconhecido" }
}