import React from "react";
import i9 from "../assets/i9.png";

const AcHub = () => {
  return (
    <div className="mt-[150px]">
      <div className="flex justify-evenly items-center">
        <div>
          <h1 className="text-[58px]">The AC Hub</h1>
          <p className="text-[20px] w-[550px] pt-[30px] pb-[30px]">
            Explore our dedicated online resources. We've got the tips, tricks
            and online accounting know-how for business success.
          </p>
          <button className="cursor-pointer p-[10px] w-[120px] rounded-3xl bg-[#F7B2B7] ">
            View Hub
          </button>
        </div>
        <img src={i9} alt="" />
      </div>
    </div>
  );
};

export default AcHub;
