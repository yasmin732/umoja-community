# Umoja Community API

NestJS REST API for creating, listing, searching, and retrieving communities.

## Requirements
- Node.js 20 or newer
- npm
- Nest CLI is optional (the project includes its generated structure)

## Install and run

```bash
npm install
npm run start:dev
```

The API runs at `http://localhost:3000` and uses the global `/api` prefix.

## Endpoints

### Create a community

```bash
curl -i -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Dadaab Developers","description":"A community for people learning software development.","type":"professional"}'
```

Expected status: `201 Created`. The response includes a generated UUID and `createdAt`.

### List communities

```bash
curl -i http://localhost:3000/api/communities
```

Expected status: `200 OK`.

### Search by name

```bash
curl -i "http://localhost:3000/api/communities?search=dadaab"
```

Search is case-insensitive and matches part of a community name.

### Get one community

Copy an ID from the create/list response:

```bash
curl -i http://localhost:3000/api/communities/COMMUNITY_ID
```

Expected status: `200 OK`, or `404 Not Found` if the ID does not exist.

## Tests

```bash
npm test
npm run test:e2e
```

The unit tests cover creation, listing, case-insensitive filtering, lookup, and 404 behavior. The e2e tests exercise the HTTP endpoints and status codes.

## Important storage note

Communities are stored in a private array in `CommunitiesService`. They are lost when the server restarts. This is intentional for the assignment. The controller uses only the service contract, so the service can later be changed to use MongoDB without changing the controller.

See [`docs/design.md`](docs/design.md) for user stories, roles, entities, API design, and migration notes.
