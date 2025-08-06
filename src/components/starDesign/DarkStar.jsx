import React from "react";
import { FaStar } from "react-icons/fa";

function DarkStar() {
  return (
    <>
      <div className="darkStar flex justify-center items-center">
        {" "}
        <div className="line bg-black h-1 w-[7rem]"></div>
        <div className="star text-black mx-2">
          <FaStar />
        </div>
        <div className="line bg-black h-1 w-[7rem]"></div>
      </div>
    </>
  );
}

export default DarkStar;
