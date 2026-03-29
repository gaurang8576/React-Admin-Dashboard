# React Admin Dashboard

A clean, responsive admin dashboard built with React and Vite. It allows administrators to securely log in, manage user accounts, and view bus vendor details. The project features a custom UI, paginated data tables, live search, and protected routes.


## 🚀 Features

*   **Authentication & Security**: Secure login/registration flows with JWT-based token persistence (`localStorage`).
*   **Routing Guards**: 
    *   `ProtectedRoute`: Prevents unauthorized access to dashboard pages.
    *   `GuestRoute`: Redirects logged-in users away from auth pages.
*   **Advanced Data Tables**: Feature-rich data tables including pagination, sorting, and live searching.
*   **Modular Architecture**: Clean separation of concerns with dedicated `services`, `hooks`, `components`, and `features` directories.
*   **Reusable UI Components**: Custom-built `Modal`, `DataTable`, `Pagination`, `SearchBar`, and SVG icons.
*   **Responsive Design**: A sleek, modern UI built with custom CSS variables and utility patterns.

## 🛠️ Technology Stack

*   **Frontend**: React 19, Vite
*   **Routing**: React Router DOM (v7)
*   **Styling**: Vanilla CSS (modular component styles + shared global utilities)
*   **Notifications**: React Hot Toast
*   **APIs**: Integrates with [FreeProjectAPI](https://freeprojectapi.com/) (`BusBooking` & `CollegeProject` modules)

## 📁 Project Structure

```
src/
├── assets/             # Static images and icons
├── components/         # Shared, reusable UI components
│   ├── layout/         # Navbar, Route Guards (Protected/Guest)
│   └── ui/             # DataTable, Modal, Pagination, SearchBar, Icons
├── constants/          # App-wide constants (e.g., API Base URLs, Pagination config)
├── context/            # Global state (AuthContext)
├── data/               # Static data (Table columns, Screensaver slides)
├── features/           # Self-contained feature modules (Pages & their specifics)
│   ├── auth/           # Login, Register
│   ├── screensaver/    # Welcome screensaver
│   ├── users/          # Users dashboard (CRUD operations)
│   └── vendors/        # Bus vendors directory
├── hooks/              # Custom React hooks (e.g., useSearch)
├── services/           # API service layer (Auth, Users, Vendors)
└── styles/             # Global stylesheets (shared.css)
```

## ⚙️ Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## 🌐 API Integrations

This project fetches data from `api.freeprojectapi.com`.
The `src/constants/api.js` file manages the base URLs:
*   `BusBooking`: Used for authentication, getting bus vendors, and user mutations (update/delete).
*   `CollegeProject`: Used for fetching the main list of users (`GetAllUsers`).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
