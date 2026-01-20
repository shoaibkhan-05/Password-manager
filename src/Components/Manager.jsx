import React, { useEffect, useState } from "react";
import { useRef } from "react";
import Passwordlist from "./Passwordlist";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bounce } from "react-toastify";

function Manager() {
  const ref = useRef();
  const inputref = useRef();

  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const getPassword = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    setpasswordArray(passwords);
    console.log(passwords);
  };

  useEffect(() => {
    getPassword();
  }, []);

  const showpassword = () => {
    if (ref.current.src.includes("crosseye.svg")) {
      ref.current.src = "eye.png";

      inputref.current.type = "text";
    } else {
      ref.current.src = "crosseye.svg";
      inputref.current.type = "password";
    }
  };

  const savepassword = async () => {
    if (
      form.site.length > 0 &&
      form.password.length > 0 &&
      form.username.length > 0
    ) {
      // await fetch("http://localhost:3000/",{method:"DELETE",headers:{"content-Type": "application/json"},
      // body:JSON.stringify({id: form.id})})

      await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: form.id }),
      });

      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: uuidv4() }),
      });
      setform({ site: "", username: "", password: "" });
      toast.success("Saved Successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    } else {
      toast.error("Password not Saved ");
    }
  };

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="absolute h-full top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]">
        {" "}
      </div>

      <div className=" p-2 md:p-0 md:mycontainer  sm:mycontainer ">
        <h1 className="text-4xl text font-bold text-center">
          <span className="text-green-700 text-4xl"> &lt;</span>
          Pass
          <span className="text-green-700 text-4xl">OP/&gt;</span>
        </h1>
        <p className="text-green-900 text-center text-lg">
          Your own Password Manager
        </p>
        <div className="text-white flex flex-col p-4 gap-8  mx-auto w-[90%] ">
          <input
            type="text"
            id="3"
            name="site"
            required
            value={form.site}
            onChange={handlechange}
            className="rounded-full border border-green-500 w-full text-black p-4 py-1 bg-white"
            placeholder="Enter website URL"
          />

          <div className="flex w-full gap-10 md:flex-row flex-col ">
            <input
              className="rounded-full border border-green-500  w-full text-black p-4 py-1 bg-white"
              type="text"
              id="2"
              required
              name="username"
              value={form.username}
              placeholder="Enter UserName "
              onChange={handlechange}
            />

            <div className="relative  ">
              <input
                className="rounded-full border border-green-500 w-full  text-black p-4 py-1 bg-white "
                type="password"
                ref={inputref}
                id="1"
                name="password"
                required
                value={form.password}
                placeholder="Enter Password "
                onChange={handlechange}
              />
              <span
                className="absolute right-0 top-0 cursor-pointer  "
                onClick={showpassword}
              >
                <img
                  src="crosseye.svg"
                  ref={ref}
                  alt="eye"
                  className="p-1.5"
                  width={35}
                />
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              className="bg-green-600 text-white-700 px-4  flex items-center py-1 rounded-3xl font-bold hover:bg-green-500  border-1 border-green-900"
              onClick={savepassword}
            >
              <lord-icon
                src="https://cdn.lordicon.com/sqmqtgjh.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#000000"
              ></lord-icon>
              &nbsp; Save Password
            </button>
          </div>
        </div>
      </div>

      <Passwordlist
        password={passwordArray}
        setpassword={setpasswordArray}
        forminfo={form}
        setform={setform}
      />
    </>
  );
}

export default Manager;
