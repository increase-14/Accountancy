import React from "react";

const Ready = () => {
  return (
    <div className="mt-[150px] flex justify-center mb-[50px]">
      <div className="bg-[#8BD4D6] w-[75%] rounded-xl p-[40px] flex justify-evenly items-center">
        <div>
          <h1 className="text-[46px] pb-[50px]">
            Ready to Switch? It's simple.
          </h1>
          <h1 className="text-[20px]">Speak to an expert today</h1>
        </div>
        <button className="cursor-pointer p-[10px] w-[150px] text-white rounded-3xl bg-black">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Ready;
