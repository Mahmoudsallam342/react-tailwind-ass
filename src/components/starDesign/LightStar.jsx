import React from "react";
import { FaStar } from "react-icons/fa";
function LightStar() {
  return (
    <>
      <div className="lightStar flex justify-center items-center">
        {" "}
        <div className="line bg-white h-1 w-[7rem]"></div>
        <div className="star text-white mx-2">
          <FaStar />
        </div>
        <div className="line bg-white h-1 w-[7rem]"></div>
      </div>
    </>
  );
}

export default LightStar;
