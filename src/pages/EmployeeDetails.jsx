import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSystemEmployee } from "../store";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

export default function EmployeeDetails() {
  const { getEmployeeById } = useSystemEmployee();
  const params = useParams();
  const employee = getEmployeeById(params.employeeId);
  const { removeEmployee } = useSystemEmployee();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    Swal.fire({
      title: "Delete Employee?",
      text: "This action cannot be undone. The employee record will be permanently removed from the system.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        removeEmployee(employee.id);
        // toast.success("Employee deleted successfully");
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        navigate("/employee");
      }
    });
  };

  if (!employee) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500">
            Employee Not Found
          </h1>
          <p className="text-gray-600 mt-2">
            The employee with ID {params.employeeId} does not exist.
          </p>
          <button
            onClick={() => navigate("/employee")}
            className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4"
          >
            Back to Employees
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full h-full flex flex-col items-start gap-4">
      <div className="w-full shadow border-b border-gray-300 p-3 rounded-md">
        <h1 className="text-2xl font-bold p-3">
          Employee {employee.name} Info
        </h1>
        <div className="grid grid-cols-2 gap-4 p-3 text-base">
          <h1>
            Name :
            <span className="font-bold text-green-500">{employee.name}</span>
          </h1>
          <h1>
            Email :
            <span className="font-bold text-blue-500">{employee.email}</span>
          </h1>
          <h1>
            Birth Date :
            <span className="font-bold text-red-500">{employee.birthDate}</span>
          </h1>
          <h1>
            Salary :
            <span className="font-bold text-red-500">{employee.salary}</span>
          </h1>
          <h1>
            Department :
            <span className="font-bold text-yellow-500">
              {employee.department}
            </span>
          </h1>
          <h1>
            Job Title :
            <span className="font-bold text-purple-500">
              {employee.jobTitle}
            </span>
          </h1>
        </div>
        <div className="flex justify-end gap-2 p-3">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
            Edit
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md"
            onClick={() => {
              handleRemove(employee.id);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
