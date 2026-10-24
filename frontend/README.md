
# Vehicle Management API Frontend

Start the backend from the `vehicle-management-api` folder with the `dev` profile (H2):

```powershell
$env:APP_PROFILE = 'dev'
mvn spring-boot:run
```

Install dependencies and start the frontend:

```sh
npm install
npm run dev
```

The API URL defaults to `http://localhost:8080`. Override it with `VITE_API_URL` in `.env`; see `.env.example`.

Checks: `npm run lint` and `npm run build`.

This React, Vite, and Material UI app provides a dashboard for the Vehicle Management API.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
