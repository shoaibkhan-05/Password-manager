import React from "react";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bounce } from "react-toastify";

function Passwordlist({  password,setpassword ,setform}) {
  const [copy, setcopy] = useState({
    site: false,
    username: false,
    password: false,
  });

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
  };

  const notify = () =>
    toast.success("copied to clipboard", {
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

  const siteCopied = () => {
    setcopy({ ...copy, site: true });
    setTimeout(() => setcopy({ ...copy, site: false }), 200);
  };
  const usernameCopied = () => {
    setcopy({ ...copy, username: true });
    setTimeout(() => setcopy({ ...copy, username: false }), 200);
  };
  const passwordCopied = () => {
    setcopy({ ...copy, password: true });
    setTimeout(() => setcopy({ ...copy, password: false }), 200);
  };

  //  const editPassword = (id) => {
  //    setform({...password.filter(i => i.id===id)[0],id:id});
  //    setpassword(password.filter(item =>item.id!==id));
    

  //  }
  const editPassword = (id) => {
  const data = password.filter(i => i.id === id)[0];
  setform({ ...data, id: id });
};


   const deletePassword = async(id) => {
    let c = confirm("Do you really wnat to Delete this password")
    if (c) {
    setpassword(password.filter(item =>item.id!==id));
    let res = await fetch("http://localhost:3000/",{method:"DELETE",headers:{"content-Type": "application/json"},
      body:JSON.stringify({id})
    })  
   
    toast.success("Deleted Successfully", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,});}
    }
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      <div className="absolute h-full top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>

      <div className=" md:mycontainer sm:mycontainer md:mb-10">
        {password.length === 0 && <div>No password to show </div>}
        {password.length != 0 && (
          <table className="table-auto  mx-auto w-[80%] rounded-xl overflow-hidden ">
            <thead className="bg-green-800 text-white ">
              <tr>
                <th className="py-2">Site</th>
                <th className="py-2">Username</th>
                <th className="py-2">Password</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="bg-green-100">
              {password.map((item) => {
                return (
                  <tr>
                    <td className="text-center w-32 py-2 border-white">
                      {" "}
                      <a href={item.site} target="_blank">
                        {item.site}
                      </a>
                      <span
                        className="cursor-pointer float-right "
                        onClick={() => {
                          copyText(item.site);
                          siteCopied();
                          notify();
                        }}
                      >
                        <ContentCopyIcon />

                        {copy.site && <span> Copied!!..</span>}
                      </span>
                    </td>

                    <td className="text-center w-32 py-2 border-white ">
                      {item.username}{" "}
                      <span
                        className="cursor-pointer float-right"
                        onClick={() => {
                          copyText(item.username);
                          usernameCopied();
                        }}
                      >
                        <ContentCopyIcon />
                        {copy.username && <span> Copied!!..</span>}
                      </span>
                    </td>
                    <td className="text-center w-32 py-2  border-white">
                      {item.password}
                      <span
                        className="cursor-pointer float-right"
                        onClick={() => {
                          copyText(item.password);
                          passwordCopied();
                        }}
                      >
                        <ContentCopyIcon />
                        {copy.password && <span> Copied!!..</span>}
                      </span>
                    </td>

                    <td className="text-center w-32 py-2  border-white">
                      <span className="cursor-pointer mx-2" onClick={()=>(editPassword(item.id))}>
                        <lord-icon
                          src="https://cdn.lordicon.com/nwfpiryp.json"
                          trigger="hover"
                          colors="primary:#ebe6ef,secondary:#f9c9c0,tertiary:#242424,quaternary:#3a3347"
                          style={{ width: "25px", height: "25px" }}
                        ></lord-icon>
                      </span>{" "}
                      &nbsp;
                      <span className="cursor-pointer mx-2" onClick={()=>(deletePassword(item.id))}> 
                        {" "}
                        <lord-icon
                          src="https://cdn.lordicon.com/jzinekkv.json"
                          trigger="hover"
                          style={{ width: "25px", height: "25px" }}
                        ></lord-icon>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default Passwordlist;
