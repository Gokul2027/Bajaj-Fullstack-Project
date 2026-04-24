const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function buildEndpoint(baseUrl) {
  return `${baseUrl.replace(/\/$/, '')}/bfhl`;
}

export async function submitBfhl(data) {
  const response = await fetch(buildEndpoint(API_BASE_URL), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ data })
  });

  if (!response.ok) {
    let message = 'The API request could not be completed.';

    try {
      const payload = await response.json();
      if (payload.error) {
        message = payload.error;
      }
    } catch (_error) {
      message = 'The API returned an unreadable error response.';
    }

    throw new Error(message);
  }

  return response.json();
}

export { API_BASE_URL };

