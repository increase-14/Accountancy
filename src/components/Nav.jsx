import React from "react";
import logo from "../assets/logotip.svg";

const Nav = () => {
  return (
    <div>
      <nav className="flex justify-evenly items-center pt-[20px]">
        <img src={logo} alt="" />
        <div className="flex gap-[30px] items-center">
          <h1 className="text-[20px]">Home</h1>
          <h1 className="text-[20px]">How it works</h1>
          <h1 className="text-[20px]">What we do</h1>
          <h1 className="text-[20px]">Who we help</h1>
          <h1 className="text-[20px]">Resources</h1>
          <button className="cursor-pointer p-[10px] border rounded-3xl">Login</button>
          <button className="cursor-pointer p-[10px] w-[150px] text-white rounded-3xl bg-black">Talk to an Expert</button>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
