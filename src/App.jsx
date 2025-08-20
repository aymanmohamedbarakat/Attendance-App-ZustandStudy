import React from "react";
import Container from "./components/UI/Container";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout";
import EmployeeLayout from "./components/Layout/EmployeeLayout";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeNew from "./pages/EmployeeNew";

export default function App() {
  return (
    <Container>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<h1>write in path /employee</h1>} />
        </Route>

        {/* <Route path="employee" element={<EmployeeLayout />}> */}
        <Route path="employee">
          <Route index element={<EmployeeList />} />
          <Route path="new" element={<EmployeeNew />} />
          <Route path=":employeeId" element={<EmployeeDetails />} />
        </Route>

        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<h1>404 page not found</h1>} />
      </Routes>
    </Container>
  );
}

//estimates Design
// URL ==> domain/path => element

// Report - total attendence - rates
// Profile for admin
// Dashboard (using strapi)
// Page for hr to Control center (days of attendence - working time - limit of attendence time - cretira )
// Login page
// Table of employess (read - add new - delete - edit - show ) Protected (hr)
// Daily Form
// Search input => all employees (form for attends )
// Report => table (print as pdf - printer) - api excel
// We will create for this system using strapi
// profile for employee
// featyres (admin user - employee - stackholder - attendace)
// routes
// shared state
// proteced - authorite

// spa ( single page application) - no need for html files
// virtual dom
// domain / psth ===> element
// <BrowserRouter></BrowserRouter>

// type of route
//static route
//nested route
//dynamic route
