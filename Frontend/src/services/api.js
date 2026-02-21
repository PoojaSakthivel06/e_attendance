const BASE_URL = 'http://localhost/e-attendance';

export const apiPost = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (err) {
    console.error('Raw response:', text);
    throw new Error('Invalid JSON response from server');
  }
};

export const apiGet = async endpoint => {
  const response = await fetch(`${BASE_URL}/${endpoint}`);
  return response.json();
};
