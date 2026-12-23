# Twitter Clone · Full-stack social app

![React](https://img.shields.io/badge/React-18-087ea4) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Express](https://img.shields.io/badge/Express-4-222222) ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-116149) ![Socket.IO](https://img.shields.io/badge/Socket.IO-4-262626)

A learning project for building a social feed with React and TypeScript. Users can publish short posts, follow accounts and have one-to-one conversations. Express handles HTTP requests, MongoDB stores the records, and Socket.IO delivers live events.

[Run locally](#run-locally) · [Screens](#screens) · [Tests](#tests) · [Source map](#source-map)

![Public feed with three fictional accounts and a post composer](screenshots/feed.png)

## Screens

Screens captured from a local build using fictional demo data.

| Sign in | Create an account |
|---|---|
| ![Sign-in page](screenshots/login.png) | ![Registration form](screenshots/register.png) |

<details>
<summary>View a profile and its posts</summary>

![Design Lab example profile](screenshots/profile.png)
</details>

## Run locally

Use Node.js 24, npm and a running MongoDB instance. The application runs from the directory containing package.json.

```sh
git clone https://github.com/marellasiva/twitter-clone.git
cd twitter-clone
npm ci
npm run setup
npm run build
npm start
```

If you downloaded the ZIP, start at **npm ci** from the extracted project directory. Wait for **MongoDB connected**, then visit [the local app](http://127.0.0.1:3001/register). Create a test account, publish a short post and reload the feed.

The setup command generates two independent token secrets in a local .env file. It preserves an existing file. The default database is mongodb://127.0.0.1:27017/twitter_clone. Change MONGODB_URI in .env for a different database. Keep .env private.

For hot reload, stop the combined server. Run **npm run server** and **npm run dev** in separate terminals. Open http://localhost:5173. Vite proxies /api, /uploads and /socket.io to port 3001.

## Architecture

```mermaid
flowchart TD
  A[React client] -->|HTTP| B[Express routes]
  B --> C[Mongoose]
  C --> D[(MongoDB)]
  B -->|Message saved| E[Socket.IO]
  E -->|Recipient room| F[Recipient client]
  B -->|Profile images| G[Local uploads]
```

| Action | Route |
|---|---|
| Register or sign in | POST /api/auth/register or /api/auth/login |
| Create a post of up to 280 characters | POST /api/tweets |
| Read the public feed | GET /api/tweets/public |
| Read the following feed | GET /api/tweets/timeline |
| Start a conversation | POST /api/dm/conversations |
| Send a message | POST /api/dm/messages |
| Check the HTTP server | GET /api/health |

## Tests

Run **npm run typecheck** and **npm run build** from the repository root.

With a server running on port 3001 and a disposable database, run **npm run smoke** in a second terminal. This writes three test accounts, a post and a conversation. The test checks the health endpoint, registration, feed visibility and delivery of a direct-message event to the recipient among three connected clients. It leaves the test data in the database.

For a short demo, sign in with separate browser profiles, create a post, open the author's profile, then send a test message to the second account.

## Source map

| Folder | Contents |
|---|---|
| [src/components](src/components) | Feed, composer, profiles, search and messaging screens |
| [src/contexts](src/contexts) | Authentication and socket connection state |
| [server/routes](server/routes) | Express endpoints |
| [server/models](server/models) | MongoDB schemas |
| [server/middleware](server/middleware) | Request authentication and blocking checks |
| [scripts](scripts) | Local environment setup and smoke test |

## Deployment notes

This repository documents a local demo. The combined build needs a persistent Node process with WebSocket support, a MongoDB connection and persistent storage for uploads. Static hosting alone cannot run the API. A public deployment needs deployment-specific secrets, origin controls and upload review. Images are publicly served from /uploads, so use non-sensitive test images only. The current upload limit is 5 MiB per JPEG, PNG or WebP file.

## Maintainer

[Marella Siva](https://github.com/marellasiva) · [Portfolio](https://marellasiva.github.io/) · [LinkedIn](https://www.linkedin.com/in/marellasiva/)

Independent educational project. No affiliation with X or Twitter.
