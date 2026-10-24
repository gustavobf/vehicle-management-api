# Vehicle Management

Manage vehicles, brands, models, dealerships, ads, and orders in one place.
Built with Spring Boot and React, with JWT authentication and Swagger documentation.

## Getting Started

With Docker running, open a terminal in the project root and run:

```sh
docker compose up --build -d
```

- **App:** http://localhost:8083
- **API docs:** http://localhost:8082/swagger-ui.html

Create an account in the app to get started. Docker builds and runs both services,
so you do not need Java or Node.js installed locally.

To stop everything:

```sh
docker compose down
```

## A Few Things to Know

- The backend lives in `backend/` and the frontend in `frontend/`.
- This Docker setup is for local use. H2 data resets when the backend restarts.
- Permanent deletion requires two confirmations and removes linked records and order history.