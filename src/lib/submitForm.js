const endpoint = import.meta.env.VITE_FORM_ENDPOINT

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

function buildBody(payload) {
  if (!endpoint.includes('api.emailjs.com')) return payload

  return {
    service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    user_id: import.meta.env.VITE_EMAILJS_USER_ID,
    template_params: payload,
  }
}

export async function submitForm(values) {
  const { website, ...payload } = values

  if (website) {
    await wait(300)
    return { ok: true, demo: false }
  }

  if (!endpoint) {
    await wait(450)
    return { ok: true, demo: true }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildBody(payload)),
  })

  if (!response.ok) {
    throw new Error(`Form delivery failed with status ${response.status}`)
  }

  return { ok: true, demo: false }
}

export default submitForm
