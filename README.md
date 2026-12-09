# MediSlot AI

[Book a demo appointment on Vercel](https://medislot-ai-charan.vercel.app)

## Appointment desk update

The new booking desk is a standalone demo that uses the six fictional specialists and clinic hours from the original scheduler. Ask the booking assistant for a specialist and a preferred time, choose a suggestion and confirm in chat. You can also browse the timetable manually. **My booking** lets you look up a reservation or cancel it. The desk does not request a patient name, phone number or symptoms.

- A responsive clinic timetable shows the next opening and four weeks of available appointments in India Standard Time.
- The hosted SQL database persists reservations. A unique constraint on doctor, date and time prevents two patients claiming the same slot. Cancelling immediately releases it.
- Booking codes are generated at random. The database stores their SHA-256 digests. Anyone holding the original code can manage that booking.
- The appointment desk has its own reservation database. Its timetable is independent of the original MongoDB chatbot and staff dashboard documented below. These are fictional appointments.

### Conversational booking

Try **“Book a skin specialist on Thursday afternoon”**, select **1** and reply **“confirm”**. The assistant returns the private code from the same reservation database used by the timetable. It can also ask which department you mean, look up a doctor by surname, and refine a search by weekday, date (YYYY-MM-DD), today, tomorrow, morning, afternoon or exact time. Say **“start over”** to clear the conversation.

The assistant uses a local nearest-neighbour character n-gram classifier trained on specialty names and common booking phrases. It runs in the browser without an external model service or API key. Suggested appointments come from the scheduling API. Confirmation rechecks the slot before writing the reservation.

### Patient accounts and recovery

Choose **Sign in → Create account** to register a username and password. Save the one-time recovery code. Under **Forgot password?**, use the username and recovery code to set a new password. Resetting replaces the code and signs out earlier sessions. Recovery uses the saved code, without email delivery. Google accounts use Google’s own recovery flow.

**My account** lists reservations made while signed in, including AI-assisted bookings. Guest reservations remain manageable by their private booking code.

The Google Identity Services integration becomes visible when the deployment has a web OAuth client ID in `GOOGLE_CLIENT_ID`. Register the deployed HTTPS origin as an authorized JavaScript origin. The backend verifies the signed credential, audience, issuer, expiry and nonce before creating a session. Google and username accounts are separate.

### Source and verification

The deployed Worker is in `appointment-desk.mjs`. Its D1 database uses the `DB` binding and the schemas in `appointment-desk.sql` and `appointment-accounts.sql` (apply in that order). Vercel builds the patient-facing homepage directly from the Worker with `node build-vercel.mjs`. Booking and account requests use the same-origin `/api` routes. To run the database regression checks from the repository root with Node.js 24:

```sh
node appointment-desk.test.mjs
node appointment-accounts.test.mjs
```

The checks cover six specialists, competing reservations, invalid dates, booking-code lookup, cancellation and slot reuse.

## Original scheduling assistant


A conversational hospital appointment **scheduling demo**. Patients describe the appointment they want, the assistant asks for missing details, and the scheduling engine checks the request against doctor availability and hospital policy.

**[Booking conversation](./routes/chat.js)** · [Scheduling rules](./services/decision/engine.js) · [Hospital policy](./knowledge/hospital_policy.md)

![MediSlot AI landing page](./assets/landing-page.png)

## From request to appointment

| Stage | What happens |
| --- | --- |
| Collect | The chat extracts booking details and prompts for missing information. |
| Confirm | The patient reviews the details before the request reaches the decision engine. |
| Schedule | The engine considers doctor availability and relevant policy passages to confirm a slot, suggest an alternative or waitlist the request. |
| Manage | The admin interface lets staff review appointments and manage availability. |

<details>
<summary>See the booking chat in light and dark mode</summary>

![Booking chat in light mode](./assets/chatbot-light.png)

![Booking chat in dark mode](./assets/chatbot-dark.png)

</details>

## Run the demo locally

Use Node.js 20+, npm and a running MongoDB instance. From the repository root:

```sh
npm ci
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env`. Set `MONGO_URI` to a **dedicated demo database**. The seed script clears the doctor and patient collections before inserting sample records.

```sh
node scripts/seed.js
node scripts/run-ingest.js
npm start
```

Open **http://localhost:3000**. Visit `/chatbot.html` for the booking conversation or `/admin.html` for the admin interface. The policy ingestion step may download the embedding model on first use. The server provisions a default development administrator on a fresh database. Use synthetic patient data for this demo.

## Configuration

| Setting | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection. Defaults to the local `medislot-ai` database. |
| `PORT` | HTTP port, default `3000`. |
| `GROQ_API_KEY` | Optional model access. The application includes heuristic fallback logic. |
| `RAG_TOP_K` | Number of policy passages to retrieve, default `3`. |
| `SUSPICION_THRESHOLD` | Input screening threshold, default `0.55`. |

## Explore the source

[Public pages](./public/) · [Conversation routes](./routes/) · [Language processing](./services/nlp/) · [Policy retrieval](./services/rag/) · [Database models](./models/) · [Test and setup scripts](./scripts/)

Built with JavaScript, Node.js, Express and MongoDB.
