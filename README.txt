
Employee Management System

Short description
-----------------
This repository contains a Spring Boot (Maven) backend and a React + Vite frontend implementing an Employee Management System (EMS). It provides CRUD for employees, attendance tracking, salary processing, and audit logs.

Why this repo
---------------
- Clean separation of backend (Java/Spring Boot) and frontend (React + Vite).
- Simple API-driven architecture: frontend consumes REST endpoints exposed by the backend.

Quick links
-----------
- Backend source: `src/main/java/...`
- Backend config: `src/main/resources/application.properties`
- Frontend: `front-end/`
- Frontend API config: `front-end/src/services/api.js`

Features
--------
- Employee CRUD (create, read, update, delete)
- Attendance recording and reports
- Salary processing and reports
- Audit logging for system actions
- Responsive UI built with React and Tailwind CSS

Tech stack
----------
- Backend: Java + Spring Boot, Maven
- Frontend: React (v19) with Vite
- Styling: Tailwind CSS
- Build tools: Maven (backend), npm + Vite (frontend)

Prerequisites
-------------
- Java JDK (check `pom.xml` for required java.version; JDK 17+ is commonly used)
- Maven or use the included Maven wrapper: `mvnw` / `mvnw.cmd`
- Node.js (v16+) and `npm`

Installation & Running (GitHub-friendly)
---------------------------------------
Installation & Running (GitHub-friendly)
---------------------------------------
These instructions assume you are running commands from the project root (the folder that contains `pom.xml` and the `front-end/` directory).

Backend (development)

1. Build and run using the bundled Maven wrapper (PowerShell):

```powershell
# From repository root
.\mvnw.cmd spring-boot:run
```

2. Or build a jar and run it:

```powershell
# From repository root
.\mvnw.cmd clean package
java -jar target\EmpManagement-0.0.1-SNAPSHOT.jar
```

Frontend (development)

1. Install dependencies and start the dev server:

```powershell
# From repository root
cd front-end
npm install
npm run dev
```

2. Production build & preview:

```powershell
# From `front-end/`
npm run build
npm run preview   # preview the production build locally
```

Default ports and API
---------------------
- Frontend (Vite) usually serves at `http://localhost:5173`.
- Frontend expects backend API at `http://localhost:8080/api` by default (see `front-end/src/services/api.js`). Update either the frontend base URL or backend `server.port` if needed.

Environment & Configuration
---------------------------
- Backend: check `src/main/resources/application.properties` for `server.port`, datasource, and other configuration. Never store plaintext passwords or secrets in repository files.
- Frontend: adjust API base in `front-end/src/services/api.js` or add an environment variable file (e.g., `front-end/.env`) and read it from code. Example variable name: `VITE_API_BASE_URL`.

Common Issues
-------------
- CORS errors: enable CORS in the backend or configure a dev proxy in Vite.
- Port conflicts: change server port in `application.properties` or pass `--server.port` at startup.
- Database connectivity: confirm DB URL and credentials in `application.properties`. If your `application.properties` contains credentials, move them to environment variables or a local-only config file excluded by `.gitignore`.

Project layout (high level)
---------------------------
- `pom.xml` — Maven configuration for the backend
- `src/main/java` — backend Java sources
- `src/main/resources` — backend resources and `application.properties`
- `front-end/` — React app (Vite) with `package.json`, `src/`, and `public/`

Contributing
------------
Contributions are welcome. Typical workflow:

1. Fork this repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make changes and add tests where applicable
4. Create a pull request describing your changes

If you want me to, I can add a `CONTRIBUTING.md` with contribution guidelines and a basic issue template.

License
-------
Specify a license for your project. If you want a recommendation, I can add an MIT or Apache-2.0 header and `LICENSE` file.

Contact / Support
-----------------
If you need help running the project or want environment-specific instructions (Docker, DB setup, CI), tell me which option you prefer and I will add it.

Notes
-----
- This README is intentionally concise and suitable for publishing on GitHub. If you prefer `README.md` (Markdown) instead of `README.txt`, I can convert and add badges, screenshots, and other assets.

-----
File: `c:\Users\kurab\Downloads\EmpMangement\README.txt`

