import React from "react";
import LightStar from "../../../components/starDesign/LightStar";

function About() {
  return (
    <>
      <div className="aboutPage bgmain pt-32 gap-7 h-screen flex flex-col justify-center items-center text-center text-white">
        {" "}
        <h1 className="text-3xl font-extrabold uppercase">about component</h1>
        <LightStar />
        <div className="grid grid-cols-2 text-center gap-6 container">
          <div className="p1 ">
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </div>
          <div className="p2">
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
