import React from "react";
import i3 from "../assets/i3.png";
import i4 from "../assets/i4.png";
import i5 from "../assets/i5.png";

const Switch = () => {
  return (
    <div className="pl-[100px] pr-[100px] mt-[150px]">
      <h1 className="text-[58px]">Why Switch?</h1>
      <div className="flex gap-[60px] mt-[50px] mb-[50px]">
        <div className="grid">
          <img src={i3} alt="" />
          <h1 className="text-[28px]">Powerful software</h1>
          <p className="text-[18px] w-[300px]">
            Included in our service, each customer gets in-house software to
            access live financial dashboards and real-time management reports.
          </p>
        </div>
        <div className="grid">
          <img src={i4} alt="" />
          <h1 className="text-[28px]">Track cashflow</h1>
          <p className="text-[18px] w-[300px]">
            Stay on top of your working capital, taxes, and cashflow, to ensure
            your business is performing at its best.
          </p>
        </div>
        <div className="grid">
          <img src={i5} alt="" />
          <h1 className="text-[28px]">Award winning support</h1>
          <p className="text-[18px] w-[300px]">
            Expect the best from us. Get a dedicated finance team that will
            handle all your accounting, R&D credits and CFO needs.
          </p>
        </div>
      </div>
      <button className="cursor-pointer p-[10px] w-[190px] rounded-3xl bg-[#F7B2B7] ">
        Discover what we do
      </button>
    </div>
  );
};

export default Switch;
