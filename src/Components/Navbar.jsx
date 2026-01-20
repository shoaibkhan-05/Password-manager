import React, { useRef } from "react";

function Navbar() {
  const ref = useRef();
  const hoverenter = () => {
    ref.current.src = "greengit.png";
  };

  const hoverleave = () => {
    ref.current.src = "github.png";
  };

  return (
    <nav className="bg-slate-800 text-white">
      <div className=" mycontainer h-14 flex justify-between items-center px-4 py-5">
        <div className="logo font-bold ">
          <span className="text-green-700 text-2xl"> &lt;</span>
          Pass
          <span className="text-green-700">OP/&gt;</span>
        </div>
        <ul>
          <li className="flex gap-10 ">
            <a className="hover:font-bold" href="">
              Home
            </a>
            <a className="hover:font-bold" href="">
              About
            </a>
            <a className="hover:font-bold" href="">
              Contact{" "}
            </a>
            <div>
              <img
                ref={ref}
                src="github.png"
                alt="github"
                className="rounded-full cursor-pointer"
                onMouseEnter={hoverenter}
                onMouseLeave={hoverleave}
                style={{ width: "25px" }}
              />
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
