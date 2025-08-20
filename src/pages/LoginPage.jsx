import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    password: "",
  };
  const makeLogin = (values) => {
    // send collectedData to backend
    let res = true;
    if (res) {
      toast.success("Successfully Login!");
      navigate("/");
    } else {
      toast.error("Wrong userName or Password.");
    }
    //====================================
    console.log(values);
  };
  const validationSchema = Yup.object({
    email: Yup.string().email().required(),
    password: Yup.string().required(),
  });
  return (
    <div className="w-full h-full flex justify-center items-center">
      {/*from => email , password */}
      {/* uncontrolled  from (useref) --> no validation */}
      <Formik
        initialValues={initialValues}
        onSubmit={makeLogin}
        validationSchema={validationSchema}
        enableReinitialize
      >
        <Form className="bg-white shadow-2xl rounded-2xl p-3 w-[450px] flex flex-col gap-5">
          <h1 className="text-2xl text-center">Welcome back please Login </h1>
          <Field
            type="text"
            name="email"
            placeholder="Enter Your Email"
            className="input bg-white w-full"
          />
          <ErrorMessage
            name="email"
            component={"div"}
            className="text-red-500 text-xs"
          />
          <Field
            type="password"
            name="password"
            placeholder="Enter Your password"
            className="input bg-white w-full"
          />
          <ErrorMessage
            name="password"
            component={"div"}
            className="text-red-500 text-xs"
          />

          <button type="submit" className="btn btn-info w-full">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
}

//======= we go to use formik and yup to validation

// formik (replacement) , yup
// formik (have logic) , form (have UI)

// any event => Arrow Function (عشان ميشغلش ال function اول ما النظام يشتغل)

// لو هتمرر data ف لازم arrow function

/// and now it can use to use api to send data
