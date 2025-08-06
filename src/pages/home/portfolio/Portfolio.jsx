import React, { useState } from "react";
import DarkStar from "../../../components/starDesign/DarkStar";
import pic1 from "../../../imgs/imgi_1_poert1.png";
import pic2 from "../../../imgs/imgi_2_port2.png";
import pic3 from "../../../imgs/imgi_3_port3.png";
function Portfolio() {
  const pics = [pic1, pic2, pic3, pic1, pic2, pic3];
  const [pic, setPic] = useState(null);
  return (
    <>
      <div className="portfolioPage min-h-screen relative z-10 pt-32 px-8 pb-8   flex flex-col  justify-center items-center gap-7 ">
        <h1 className="font-extrabold text-2xl uppercase">
          portfolio component
        </h1>
        <DarkStar />
        <div className="grid grid-cols-3 gap-7 ">
          {pics.map((pic, idx) => (
            <div
              key={idx}
              className="portfolioPic w-full max-w-sm mx-auto relative"
              onClick={() => setPic(pic)}
            >
              <div className="layer opacity-0 rounded-3xl bgmain transition-all ease-in-out hover:opacity-95 absolute top-0 bottom-0 start-0 end-0 flex justify-center items-center text-9xl font-extrabold cursor-pointer text-white z-10">
                +
              </div>
              <img className="rounded-3xl" src={pic} alt={`pic ${idx + 1}`} />
            </div>
          ))}
        </div>
      </div>
      {/* ===========overlay======== */}
      {pic && (
        <div
          className="overLay  fixed top-0  start-0 size-full  flex justify-center items-center z-50"
          onClick={() => setPic(null)}
        >
          <img
            src={pic}
            alt="pic"
            className="max-w-full max-h-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default Portfolio;
