# Umoja Community — Core Design Document

## 1. User Stories

1. As a visitor, I want to view all communities so that I can discover groups I may want to join.
2. As a visitor, I want to search communities by name so that I can find a relevant group quickly.
3. As a visitor, I want to open a community by its ID so that I can read its details.
4. As a registered member, I want to create a community so that people with shared interests can connect.
5. As a community admin, I want to manage community information so that the details remain accurate. (Planned capability.)
6. As a member, I want to join or leave a community so that I can control my participation. (Planned capability.)
7. As a member, I want to publish posts in a community so that I can share updates and ask questions. (Planned capability.)
8. As a member, I want to see community events so that I can participate in activities. (Planned capability.)

## 2. Roles

The application has two role levels:

- **Admin:** Oversees the platform or a community. A platform admin can manage users and communities; a community admin can manage that community's details, membership, posts, and events. Authorization and admin-management endpoints are future work.
- **Member:** A registered user who can browse and search communities, view community details, join or leave communities, and participate by creating posts or attending events. Community creation is currently exposed as an API operation; authentication and role enforcement are future work.

## 3. Entities

The core domain contains five entities. Only `Community` is implemented in this assignment; the others document the planned domain model.

### User
- `id`: string/UUID, primary identifier
- `fullName`: string
- `email`: string, unique
- `passwordHash`: string (never store a plain-text password)
- `role`: `admin` or `member`
- `createdAt`: Date

### Community
- `id`: string/UUID, primary identifier
- `name`: string
- `description`: string
- `type`: `public`, `private`, `professional`, or `social`
- `createdAt`: Date

### Membership
- `id`: string/UUID, primary identifier
- `userId`: string/UUID, reference to User
- `communityId`: string/UUID, reference to Community
- `role`: `admin` or `member` within that community
- `joinedAt`: Date
- `status`: `active` or `left`

### Post
- `id`: string/UUID, primary identifier
- `communityId`: string/UUID, reference to Community
- `authorId`: string/UUID, reference to User
- `content`: string
- `createdAt`: Date
- `updatedAt`: Date

### Event
- `id`: string/UUID, primary identifier
- `communityId`: string/UUID, reference to Community
- `title`: string
- `description`: string
- `startsAt`: Date
- `endsAt`: Date
- `createdBy`: string/UUID, reference to User
- `createdAt`: Date

## 4. API

All implemented routes use the global `/api` prefix. JSON is used for request and response bodies.

| Method | Endpoint | Purpose | Success | Error |
|---|---|---|---|---|
| GET | `/api/communities` | List all communities; optional `?search=name` filters by community name (case-insensitive substring) | 200 | — |
| GET | `/api/communities/:id` | Get one community by ID | 200 | 404 if not found |
| POST | `/api/communities` | Create a community | 201 | 400 for invalid input |

### Create community request

```json
{
  "name": "Dadaab Developers",
  "description": "A community for people learning software development.",
  "type": "professional"
}
```

The server generates `id` and `createdAt`; clients must not provide them. `name` is required (maximum 100 characters), `description` is required (maximum 500 characters), and `type` must be one of the supported values.

### Example response

```json
{
  "id": "generated-uuid",
  "name": "Dadaab Developers",
  "description": "A community for people learning software development.",
  "type": "professional",
  "createdAt": "2026-12-23T00:00:00.000Z"
}
```

### Storage and migration decision

For this assignment, `CommunitiesService` owns a private in-memory array. Records disappear when the server process restarts; this is expected and acceptable for the temporary version. The controller calls the service's `findAll`, `findOne`, and `create` methods only. When MongoDB is introduced, replace the service's array-backed implementation with database operations while preserving those method signatures and response shapes. Therefore, the controller does not need to change for the storage migration. Authentication, authorization, pagination, update/delete operations, and the remaining four entities are outside the current implementation scope.
