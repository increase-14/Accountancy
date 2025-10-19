import React from "react";
import logos from "../assets/logos.svg";

const Logos = () => {
  return (
    <div className="mt-[150px]">
      <div className="flex justify-evenly">
        <h1 className="text-[27px] w-[300px]">Join 200+ amazing companies</h1>
        <img src={logos} alt="" />
      </div>
    </div>
  );
};

export default Logos;
