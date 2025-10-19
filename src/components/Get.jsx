import React from "react";
import i1 from "../assets/i1.png";

const Get = () => {
  return (
    <div>
      <div className="flex justify-center items-center mt-[100px]">
        <div>
          <h1 className="text-[70px] w-[500px]">Get your finances right</h1>
          <p className="w-[400px] text-[20px] pt-[10px] pb-[20px]">
            Get your finances right with Accountancy Cloud. We offer the best
            accounting, R&D credits and CFO services for ambitious businesses
            who want to grow.
          </p>
          <h1 className="text-[18px] pb-[20px]">Switching to us is simple</h1>
          <button className="cursor-pointer p-[10px] w-[100px] text-white rounded-3xl bg-black">
            Talk to us
          </button>
        </div>
        <img src={i1} alt="" />
      </div>
    </div>
  );
};

export default Get;
