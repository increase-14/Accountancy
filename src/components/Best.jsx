import React from "react";
import i2 from "../assets/i2.png";

const Best = () => {
  return (
    <div>
      <div className="flex justify-center items-center mt-[150px] gap-[50px]">
        <img src={i2} alt="" />
        <div>
          <h1 className="text-[70px] w-[600px]">
            The best finance stack for entrepreneurs
          </h1>
          <p className="w-[420px] text-[20px]">
            70% of companies switch to us from their DIY or legacy system. Now,
            get your bookkeeping, tax prep and CFO problems, solved. Complete
            our contact form, and find out why 9 out of 10 customers recommend
            us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Best;
