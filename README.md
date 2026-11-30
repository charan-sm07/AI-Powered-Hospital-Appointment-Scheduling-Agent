# MediSlot AI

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
