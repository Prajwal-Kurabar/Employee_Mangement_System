# Employee Management System - Frontend

A modern, responsive **Employee Management System (EMS)** frontend built with React, Vite, Tailwind CSS, and Lucide React icons. This application provides a comprehensive interface for managing employees, tracking attendance, processing salaries, and maintaining audit logs.

## 🎯 Project Overview

The EMS Frontend is a full-featured web application designed to streamline workforce management. It communicates with a backend API to perform CRUD operations on employee data, attendance records, salary information, and system audit trails.

### Key Features

- **Dashboard** - Real-time statistics and quick overview of key metrics
- **Employee Management** - Create, read, update, and delete employee records with advanced search
- **Attendance Tracking** - Mark and manage employee attendance with status options
- **Salary Processing** - Process and track employee salaries with allowances and deductions
- **Audit Logs** - Complete system activity log with action tracking
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI** - Beautiful gradient-based design with smooth animations

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 19.2.0 |
| **Build Tool** | Vite 7.2.4 |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **Language** | JavaScript (ES6+) |
| **Package Manager** | npm |

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **Backend API** running on `http://localhost:8080`

## 🚀 Quick Start

### 1. Install Dependencies

```powershell
cd c:\Users\kurab\Downloads\frontend\front-end
npm install
```

### 2. Start Development Server

```powershell
npm run dev
```

The application will be available at `http://localhost:5173`.

### 3. Access the Application

Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production (creates dist/ folder)
npm run preview  # Preview production build locally
npm run lint     # Run ESLint to check code quality
```

## 🏗️ Project Structure

```
front-end/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── eslint.config.js        # ESLint configuration
├── frontend.txt            # Complete project documentation
├── README.md              # This file
├── public/                 # Static assets
└── src/
    ├── main.jsx           # React entry point
    ├── App.jsx            # Root component
    ├── App.css            # App styles
    ├── index.css          # Global Tailwind styles
    ├── EmployeeManagementSystem.jsx  # Main application component
    └── assets/            # Images and media
```

## 🔌 API Configuration

The application connects to a backend API at:

```
http://localhost:8080
```

### Required API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Fetch all employees |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/audit` | Fetch audit logs |
| POST | `/api/salary` | Process salary |

**Note:** Ensure your backend API is running before starting the frontend.

## 🎨 Features & Functionality

### Dashboard Tab
- **Total Employees** - Count of all employees
- **Present Today** - Number of employees present
- **Monthly Payroll** - Total salary expenditure
- **Recent Activities** - Latest system activities
- Quick view of recent employees and activities

### Employees Tab
- View all employees in table format
- Search by name, email, or position
- Add new employees via modal form
- Edit existing employee information
- Delete employees with confirmation
- Status indicators (Active/Inactive)

### Attendance Tab
- Mark employee attendance
- Status options: Present, Absent, Half Day, Leave
- Add remarks for attendance records
- Select employee from dropdown

### Salary Tab
- Process monthly/yearly salaries
- Record basic salary, allowances, deductions
- Track salary by month and year
- Process salary for specific employees

### Audit Logs Tab
- Complete activity log of all system changes
- Color-coded action types (CREATE, UPDATE, DELETE)
- Timestamp of each action
- Track which entity was modified
- User attribution for each change

## 🎨 Design Details

### Color Scheme
- **Primary** - Indigo (`#4F46E5`)
- **Secondary** - Purple (`#9333EA`)
- **Success** - Green (`#16A34A`)
- **Warning** - Orange/Red (`#DC2626`)

### Responsive Design
- **Mobile** - Below 640px (sidebar collapses)
- **Tablet** - 640px to 1024px
- **Desktop** - 1024px and above

## 🐛 Troubleshooting

### "Failed to resolve import 'lucide-react'"
```powershell
npm install lucide-react
```

### Backend API not responding
Ensure your backend server is running on `http://localhost:8080`

### Port 5173 already in use
Vite will automatically use the next available port. Check the terminal output for the actual port.

### Tailwind styles not appearing
1. Verify `index.css` is imported in `main.jsx`
2. Check `tailwind.config.js` content paths
3. Restart the development server

## 🚢 Deployment

### Build for Production

```powershell
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deployment Options

1. **Netlify** - Drag and drop `dist/` folder
2. **Vercel** - Connect GitHub repository
3. **GitHub Pages** - Static site hosting
4. **Docker** - Containerize the application
5. **Traditional Server** - Copy `dist/` contents to web server

## 📝 What We Built

### Complete Employee Management System Frontend

This project includes:

1. **Employee CRUD Operations** - Full create, read, update, delete functionality
2. **Advanced Search** - Real-time filtering by name, email, or position
3. **Dashboard Analytics** - Key metrics and statistics at a glance
4. **Attendance Management** - Mark and track employee attendance
5. **Salary Processing** - Process and manage employee salaries
6. **Audit Trail** - Complete system activity log
7. **Responsive UI** - Works on all device sizes
8. **Modern Design** - Gradient-based UI with animations

## 📚 Additional Resources

For more detailed information, see:
- **`frontend.txt`** - Complete project documentation with all config files
- React documentation: https://react.dev
- Vite documentation: https://vite.dev
- Tailwind CSS: https://tailwindcss.com
- Lucide Icons: https://lucide.dev

## ⚡ Performance Features

- Efficient React Hooks for state management
- Client-side search and filtering
- Conditional modal rendering
- Optimized Tailwind CSS build
- Hot Module Replacement (HMR) in development

## 🔐 Security Notes

- Never expose API credentials in frontend code
- Use HTTPS in production
- Implement proper authentication on backend
- Sanitize user input to prevent XSS attacks

## 📅 Version Info

- **Created**: November 26, 2025
- **Last Updated**: November 30, 2025
- **Node Version**: v16+ recommended
- **npm Version**: 8.0+

## 📄 License

This project is proprietary and confidential.

---

**Ready to start?** Run the quick start commands above or check `frontend.txt` for detailed documentation.

Built with ❤️ using React and Vite
