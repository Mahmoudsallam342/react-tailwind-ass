import React from "react";
import pic from "../../imgs/imgi_1_avataaars.svg";
import LightStar from "../../components/starDesign/LightStar";
function Home() {
  return (
    <>
      <div className="home bgmain min-h-screen py-32 flex flex-col justify-center items-center gap-6">
        <div className="homePic size-64">
          <img
            src={pic}
            alt="home-pic"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-4xl font-extrabold text-center text-white uppercase">
          start Framework
        </h1>
        <LightStar />
        <p className="text-white">
          Graphic Artist - Web Designer - Illustrator
        </p>
      </div>
    </>
  );
}

export default Home;
