import { mkdir, writeFile } from 'node:fs/promises';
import desk from './appointment-desk.mjs';

const response = await desk.fetch(new Request('https://build.local/'), {});
if (!response.ok) throw new Error('Unable to render the appointment desk');
const html = await response.text();
if (!html.includes('Booking assistant') || !html.includes('Create account')) {
  throw new Error('The generated homepage is missing booking or account controls');
}
await mkdir('dist', { recursive: true });
await writeFile('dist/index.html', html);
