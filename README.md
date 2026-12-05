# Reliable HTTP Service

A small, reliable HTTP service built with Node.js and no third-party dependencies. It provides health monitoring, automated tests, and Docker-based deployment using Docker Compose.

## Features

- `GET /health` – Health check endpoint.
- `GET /hello` – Returns a greeting message.
- Returns HTTP `404` for unknown routes.
- Docker health check to monitor application health.
- Automatic container restart policy using Docker Compose.
- Automated tests using Node.js's built-in test runner.
- Runs as a non-root user inside the container.

## Prerequisites

- Node.js 22 or newer for local use.
- Docker Desktop with Docker Compose for container use.

## Run locally

Install dependencies (none are required) and start the service:

```sh
npm start
```

The service listens on port `3000` by default. Set the `PORT` environment variable to use a different port.

## Run with Docker Compose

Build and start the application:

```sh
docker compose up --build
```

Alternatively, run it in the background:

```sh
docker compose up --build -d
```

The service is available at:

`http://localhost:3000`

## Check endpoints and health

- `GET http://localhost:3000/health` returns HTTP `200` and `{"status":"ok"}`.
- `GET http://localhost:3000/hello` returns HTTP `200` and `{"message":"Hello, world!"}`.
- Other paths return HTTP `404` and `{"error":"Not found"}`.

Check the container status:

```sh
docker compose ps
```

Docker uses a health check to request `/health` from inside the container.

The `unless-stopped` restart policy restarts the container if its main process exits unexpectedly. An unhealthy health status alone does not trigger a restart.

## Run tests

```sh
npm test
```

The automated tests cover:

1. Health endpoint response.
2. Hello endpoint response.
3. Unknown endpoint returning HTTP `404`.

The tests use Node.js's built-in test runner and HTTP client. No additional testing dependencies are required.

## Shut down

If Compose is running in the foreground, press `Ctrl+C`.

Then remove the containers and network:

```sh
docker compose down
```

## Future improvements

With more time, I would add a CI pipeline using GitHub Actions to run automated tests on every code push.