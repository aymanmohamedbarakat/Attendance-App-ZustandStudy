import React from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useSystemEmployee } from "../store";
import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
export default function EmployeeNew() {
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    email: "",
    salary: "",
    birthDate: "",
    department: "",
    jobTitle: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    salary: Yup.number().positive("Must be positive").required("Required"),
    birthDate: Yup.date().required("Required"),
    department: Yup.string().required("Required"),
    jobTitle: Yup.string().required("Required"),
  });

  const handleSubmit = (values) => {
    const currentEmployee = useSystemEmployee.getState().List;

    const newEmployee = {
      id: currentEmployee.length + 1,
      ...values,
    };
    useSystemEmployee.setState({ List: [...currentEmployee, newEmployee] });
    toast.success("Employee added successfully");
    navigate("/employee");
  };
  return (
    <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 p-4 overflow-auto">
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex-1 flex flex-col">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex-shrink-0">
            <h2 className="text-2xl font-bold text-white">Add New Employee</h2>
            <p className="text-blue-100 mt-1 text-sm">
              Fill in the details to add a new team member
            </p>
          </div>

          <div className="px-8 py-8 flex-1 overflow-auto">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form className="h-full flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                  {[
                    "name",
                    "email",
                    "salary",
                    "birthDate",
                    "department",
                    "jobTitle",
                  ].map((field) => (
                    <div key={field} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 capitalize">
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <div className="relative">
                        <Field
                          name={field}
                          type={
                            field === "salary"
                              ? "number"
                              : field === "birthDate"
                              ? "date"
                              : "text"
                          }
                          placeholder={
                            field.charAt(0).toUpperCase() + field.slice(1)
                          }
                          className="input w-full border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                      <ErrorMessage
                        name={field}
                        component="div"
                        className="text-red-500 text-sm font-medium"
                      />
                    </div>
                  ))}
                </div>
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <span className="flex items-center justify-center gap-2 text-sm">
                      Add Employee
                      <Plus size={16} />
                    </span>
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
