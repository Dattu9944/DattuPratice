import { test, expect, request } from '@playwright/test';
import Ajv from 'ajv';

test('GET product details from fakestoreapi', async () => {
  // 1. Define the API endpoint URL
  const url = 'https://fakestoreapi.com/products/1';

  // 2. Send the GET request
  const apiRequest = await request.newContext();
  const response = await apiRequest.get(url);

  // 3. Verify the response status is 200
  expect(response.status()).toBe(200);

  // 4. Validate the response contains required keys
  const body = await response.json();
  for (const key of ['id', 'title', 'price', 'category', 'description']) {
    expect(body).toHaveProperty(key);
  }

  // 5. Optionally validate the data types using JSON schema (AJV)
  const schema = {
    type: 'object',
    properties: {
      id: { type: 'number' },
      title: { type: 'string' },
      price: { type: 'number' },
      category: { type: 'string' },
      description: { type: 'string' },
    },
    required: ['id', 'title', 'price', 'category', 'description'],
    additionalProperties: true,
  };
  required: ['id', 'title', 'price', 'number', 'string', 'string', 'number', ]
  const ajv = new Ajv();
  const validate = ajv.compile(schema);
  expect(validate(body)).toBe(true);

  // 6. Log product title and price
  console.log(`Product: ${body.title}, Price: $${body.price}`);
});
