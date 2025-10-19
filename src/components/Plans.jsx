import React from "react";
import i6 from "../assets/i6.png";
import i7 from "../assets/i7.png";
import i8 from "../assets/i8.png";

const Plans = () => {
  return (
    <div className="pl-[100px] pr-[100px] bg-[#FDECED] mt-[150px] pt-[50px] pb-[50px]">
      <h1 className="text-[58px]">Plans built for growth</h1>
      <div className="flex gap-[60px] mt-[50px] mb-[50px]">
        <div className="grid">
          <img src={i6} alt="" />
          <h1 className="text-[28px]">Powerful software</h1>
          <p className="text-[18px] w-[300px]">
            Included in our service, each customer gets in-house software to
            access live financial dashboards and real-time management reports.
          </p>
        </div>
        <div className="grid">
          <img src={i7} alt="" />
          <h1 className="text-[28px]">Track cashflow</h1>
          <p className="text-[18px] w-[300px]">
            Stay on top of your working capital, taxes, and cashflow, to ensure
            your business is performing at its best.
          </p>
        </div>
        <div className="grid">
          <img src={i8} alt="" />
          <h1 className="text-[28px]">Award winning support</h1>
          <p className="text-[18px] w-[300px]">
            Expect the best from us. Get a dedicated finance team that will
            handle all your accounting, R&D credits and CFO needs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Plans;
