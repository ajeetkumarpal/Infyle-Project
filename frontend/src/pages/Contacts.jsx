import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import loginApi from "../apis/login";

const Contacts = ({ setOpenModel }) => {
  const navigate = useNavigate();

  const [statusForm, setStatusForm] = useState("Register");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const userData = { name, mobile, email, password };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const result = await loginApi(statusForm.toLowerCase(), userData);
      console.log(result);
      if (result.success) {
        if (statusForm === "Register") {
          setStatusForm("Login");

          setName("");
          setMobile("");
          setPassword("");
        } else {
          localStorage.setItem("isLoddedIn", "true");

          if (setOpenModel) setOpenModel(false);

          setTimeout(() => {
            navigate("/");
          }, 100);
        }
      }
    } catch (error) {
      console.log("error in contact", error);
    }
  };

  return (
    <div className="bg-amber-500 rounded-lg w-full max-w-sm sm:max-w-md mx-auto my-2 sm:my-4 md:my-8 lg:my-10 shadow-xl">
      <form
        onSubmit={submitHandler}
        className="flex flex-col relative p-4 sm:p-5 md:p-6 bg-amber-500 rounded-lg"
      >
        <Link to={"/"}>
          <button
            className="
              text-lg sm:text-xl md:text-2xl 
              text-center 
              absolute 
              bg-pink-900 
              border border-gray-400 
              rounded-full 
              h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 
              top-2 sm:top-2 md:top-2 
              right-2 sm:right-3 md:right-4 
              text-white 
              hover:bg-pink-800 
              transition-all 
              duration-300 
              flex 
              items-center 
              justify-center
            "
            onClick={() => {
              if (setOpenModel) setOpenModel(false);
            }}
          >
            X
          </button>
        </Link>

        <p
          className="
          text-xl sm:text-2xl md:text-3xl 
          my-3 sm:my-4 md:my-4 
          font-semibold 
          text-center 
          text-white
        "
        >
          {statusForm === "Register" ? "Register" : "Login"}
        </p>

        {statusForm === "Register" && (
          <>
            <input
              type="text"
              name="name"
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Name"
              className="
                my-1 sm:my-1.5 md:my-1.5 
                py-1.5 sm:py-2 md:py-2 
                rounded 
                px-3 sm:px-4 
                border border-gray-300 
                bg-white 
                text-sm sm:text-base
                focus:outline-none 
                focus:ring-2 
                focus:ring-amber-700
              "
            />
            <input
              type="text"
              name="mobile"
              onChange={(e) => setMobile(e.target.value)}
              value={mobile}
              placeholder="Mobile Number"
              className="
                my-1 sm:my-1.5 md:my-1.5 
                py-1.5 sm:py-2 md:py-2 
                rounded 
                px-3 sm:px-4 
                border border-gray-300 
                bg-white 
                text-sm sm:text-base
                focus:outline-none 
                focus:ring-2 
                focus:ring-amber-700
              "
            />
          </>
        )}

        <input
          type="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Email"
          className="
            my-1 sm:my-1.5 md:my-1.5 
            py-1.5 sm:py-2 md:py-2 
            rounded 
            px-3 sm:px-4 
            border border-gray-300 
            bg-white 
            text-sm sm:text-base
            focus:outline-none 
            focus:ring-2 
            focus:ring-amber-700
          "
        />

        <input
          type="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Password"
          className="
            mt-1 sm:mt-1.5 md:mt-1.5 
            py-1.5 sm:py-2 md:py-2 
            rounded 
            px-3 sm:px-4 
            border border-gray-300 
            bg-white 
            text-sm sm:text-base
            focus:outline-none 
            focus:ring-2 
            focus:ring-amber-700
          "
        />

        <div className="flex flex-col sm:flex-row justify-between items-center my-1 sm:my-0.5 gap-2 sm:gap-0">
          <p className="text-xs sm:text-sm text-gray-800 font-semibold">
            Forgot your password?
          </p>
          <button
            type="button"
            onClick={() =>
              setStatusForm(
                `${statusForm === "Register" ? "Login" : "Register"}`,
              )
            }
            className="text-xs sm:text-sm text-gray-800 font-semibold underline hover:text-gray-900 transition"
          >
            {statusForm === "Register" ? "Login" : "Create your account"} Here
          </button>
        </div>

        <button
          className="
          h-10 sm:h-11 md:h-12 
          my-5 sm:my-6 md:my-8 
          w-full 
          bg-gray-900
          text-white 
          font-semibold 
          rounded 
          text-sm sm:text-base
          hover:bg-gray-700 
          transition-all 
          duration-300
          hover:scale-[1.02]
        "
        >
          {statusForm === "Register" ? "Register" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Contacts;
