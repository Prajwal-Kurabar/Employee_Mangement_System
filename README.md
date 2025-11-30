# Employee Management System

![Java](https://img.shields.io/badge/Java-21-orange?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.0-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple?style=flat-square)
![MySQL](https://img.shields.io/badge/MySQL-9.5.0-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A comprehensive Employee Management System (EMS) built with **Spring Boot** backend and **React + Vite** frontend. Manage employees, track attendance, process salaries, and maintain audit logs with a clean REST API and responsive UI.

---

## 🎯 Overview

The Employee Management System provides a complete solution for managing workforce operations:

- **Employee Management** — CRUD operations with department grouping
- **Attendance Tracking** — Mark and report attendance with date ranges
- **Salary Processing** — Process salaries with automatic calculations
- **Audit Logging** — Complete system activity tracking
- **Department Statistics** — Analytics and reports by department

---

## ✨ Key Features

- ✅ **Complete CRUD Operations** — Create, read, update, delete employees and related records
- ✅ **Real-time Audit Logging** — Track all changes with timestamps and actor info
- ✅ **Department-based Organization** — Group employees by department with stats
- ✅ **Attendance Management** — Mark, report, and analyze attendance with date filters
- ✅ **Automated Salary Calculations** — Process salaries with allowances and deductions
- ✅ **Statistical Reports** — Department and monthly salary statistics
- ✅ **RESTful API** — Clean, well-documented endpoints with JSON payloads
- ✅ **CORS Enabled** — Frontend-friendly cross-origin requests
- ✅ **Responsive UI** — Mobile-friendly React interface with Tailwind CSS
- ✅ **Error Handling** — Comprehensive HTTP status codes and error messages

---

## 🛠️ Tech Stack

### Backend
| Component | Version |
|-----------|---------|
| **Java** | 21 |
| **Spring Boot** | 4.0.0 |
| **Spring Data JPA** | Latest |
| **MySQL** | 9.5.0 |
| **Maven** | 3.x |
| **Lombok** | Latest |

### Frontend
| Component | Version |
|-----------|---------|
| **React** | 19.2.0 |
| **Vite** | 7.2.4 |
| **Tailwind CSS** | 3.4.18 |
| **Lucide React** | 0.555.0 |
| **React Router** | 7.9.6 |
| **Chart.js** | 4.5.1 |

---

## 📋 Prerequisites

- **Java JDK 21+**
- **Maven 3.6+** (or use bundled `mvnw`)
- **Node.js 16+** and **npm 8+**
- **MySQL 9.5+** running locally
- **Git** (optional, for cloning)

---

## 🚀 Quick Start

### 1. Database Setup

Start MySQL and run:

```sql
CREATE DATABASE employee_db;
CREATE USER 'db_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON employee_db.* TO 'db_user'@'localhost';
FLUSH PRIVILEGES;
```

Update `src/main/resources/application.properties` with your DB credentials (use environment variables in production):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
server.port=8080
```

### 2. Backend (Spring Boot)

From the project root:

```powershell
# Run with Maven wrapper
.\mvnw.cmd spring-boot:run
```

Or build and run as jar:

```powershell
.\mvnw.cmd clean package
java -jar target\EmpManagement-0.0.1-SNAPSHOT.jar
```

Backend runs on `http://localhost:8080`

### 3. Frontend (React + Vite)

Open a new terminal and navigate to `front-end/`:

```powershell
cd front-end
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## 📊 API Overview

### Base URL
```
http://localhost:8080/api
```

### Main Endpoints

#### Employees
- `GET /employees` — List all employees
- `POST /employees` — Create employee
- `GET /employees/{id}` — Get employee by ID
- `PUT /employees/{id}` — Update employee
- `DELETE /employees/{id}` — Delete employee
- `GET /employees/department/{deptId}` — Employees by department

#### Attendance
- `POST /attendance` — Mark attendance
- `GET /attendance/employee/{empId}` — Get employee attendance
- `GET /attendance/report/{empId}?startDate=...&endDate=...` — Attendance report
- `GET /attendance/department/{deptId}/stats?startDate=...&endDate=...` — Department stats

#### Salary
- `POST /salary` — Process salary
- `GET /salary/employee/{empId}` — Get employee salary records
- `GET /salary/department/{deptId}/report` — Department salary report
- `GET /salary/stats?month=X&year=Y` — Monthly salary statistics

#### Audit Logs
- `GET /audit` — All audit logs
- `GET /audit/{entity}/{entityId}` — Logs for specific entity

### Request/Response Example

**Create Employee (POST /api/employees)**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "9876543210",
  "position": "Software Engineer",
  "basicSalary": 50000.0,
  "joiningDate": "2024-01-15",
  "department": { "id": 1 },
  "status": "ACTIVE"
}
```

**Response (201 Created)**

```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "9876543210",
  "position": "Software Engineer",
  "basicSalary": 50000.0,
  "joiningDate": "2024-01-15",
  "department": { "id": 1, "name": "IT" },
  "status": "ACTIVE",
  "createdAt": "2024-11-26T10:00:00",
  "updatedAt": "2024-11-26T10:00:00"
}
```

See [Backend README](./README.txt) and [Frontend README](./front-end/frontend.txt) for detailed API documentation.

---

## 📁 Project Structure

```
EmpMangement/
├── README.md                          # This file
├── README.txt                         # Backend overview
├── pom.xml                            # Maven configuration
├── mvnw, mvnw.cmd                     # Maven wrapper
├── src/
│   ├── main/
│   │   ├── java/com/EmpMag/EmpMangement/
│   │   │   ├── EmpMangementApplication.java
│   │   │   ├── controller/            # REST controllers
│   │   │   ├── service/               # Business logic
│   │   │   ├── repository/            # Data access
│   │   │   └── entity/                # JPA entities
│   │   └── resources/
│   │       └── application.properties # Backend config
│   └── test/                          # Unit tests
├── front-end/                         # React + Vite app
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── public/
└── target/                            # Build output
```

---

## 🔒 Security & Configuration

### Never Commit Secrets

Do NOT commit database passwords, API keys, or other secrets. Instead:

1. **Use Environment Variables** in `application.properties`:
   ```properties
   spring.datasource.username=${DB_USERNAME}
   spring.datasource.password=${DB_PASSWORD}
   ```

2. **Create `.env` Files** (excluded from git via `.gitignore`):
   ```
   DB_USERNAME=db_user
   DB_PASSWORD=your_secure_password
   ```

3. **Add to `.gitignore`**:
   ```
   application-local.properties
   .env
   .env.local
   ```

### CORS Configuration

Frontend and backend may run on different ports during development. CORS is enabled on all backend endpoints:

```java
@CrossOrigin(origins = "*")
```

For production, restrict origins to your frontend domain.

---

## 🧪 Testing

Run unit tests (if available):

```powershell
.\mvnw.cmd test
```

---

## 📦 Build for Production

### Backend

```powershell
.\mvnw.cmd clean package -DskipTests
```

Output: `target/EmpManagement-0.0.1-SNAPSHOT.jar`

Deploy the jar or containerize with Docker.

### Frontend

```powershell
cd front-end
npm run build
```

Output: `front-end/dist/` — ready to deploy to any static host (Netlify, Vercel, S3, etc.).

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| **Port 8080 in use** | Change `server.port` in `application.properties` or kill the process |
| **Port 5173 in use** | Vite will auto-pick next port; check terminal output |
| **Database connection fails** | Verify MySQL is running, credentials are correct, and DB exists |
| **CORS errors in frontend** | Ensure backend is running on `http://localhost:8080` or update `VITE_API_BASE_URL` |
| **Module not found (frontend)** | Run `npm install` in `front-end/` directory |

---

## 📚 Documentation

- **[Backend README](./README.txt)** — Detailed API docs, entity schemas, setup instructions
- **[Frontend README](./front-end/frontend.txt)** — Frontend setup, env vars, components overview
- **[HELP.md](./HELP.md)** — Additional help and troubleshooting

---

## 🤝 Contributing

We welcome contributions! Follow these steps:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feat/your-feature`
3. **Make your changes** and add tests if applicable
4. **Commit** with clear messages: `git commit -m "feat: add new feature"`
5. **Push** to your fork: `git push origin feat/your-feature`
6. **Open a Pull Request** describing your changes

### Code Style
- Follow Java conventions (camelCase, meaningful names)
- Use Lombok `@Data`, `@Slf4j` for cleaner code
- Comment complex business logic
- Write unit tests for new features

---

## 📄 License

This project is open-source and available under the [MIT License](./LICENSE).

---

## 📞 Support & Contact

- **Issues**: Open a GitHub issue for bugs or feature requests
- **Questions**: Check [HELP.md](./HELP.md) or README files for detailed docs
- **Email**: [contact info, if applicable]

---

## 🗺️ Roadmap

- [ ] User authentication & role-based access control (RBAC)
- [ ] Export reports to PDF/Excel
- [ ] Email notifications for salary processing
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with payroll systems
- [ ] Multi-language support (i18n)
- [ ] Dark mode UI theme

---

## ✅ Checklist for First Run

- [ ] Java 21+ installed and `JAVA_HOME` set
- [ ] MySQL running locally
- [ ] Database `employee_db` created with user
- [ ] Backend `application.properties` updated with DB credentials
- [ ] Frontend `package.json` dependencies installed
- [ ] Backend running on `http://localhost:8080`
- [ ] Frontend running on `http://localhost:5173`
- [ ] No CORS or connection errors in browser console

---

## 🎓 Learning Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

<div align="center">

**Built with ❤️ using Spring Boot & React**

*Last updated: November 30, 2025*

</div>
