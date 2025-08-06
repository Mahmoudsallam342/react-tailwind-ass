import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { CiGlobe } from "react-icons/ci";
function Footer() {
  return (
    <>
      <div className="grid grid-cols-3 md:grid-cols-3 gap-8 md:gap-4 text-center bgdark p-24">
        <div className="col1  text-white space-y-4">
          <h1 className="uppercase font-extrabold text-2xl">location</h1>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="col2 text-white space-y-4">
          <h1 className="font-extrabold text-2xl">AROUND THE WEB</h1>
          <div className="socials flex justify-center">
            <div className="iconContainer   rounded-full p-2 border-2 border-white me-2  ">
              <FaFacebook />
            </div>
            <div className="iconContainer   rounded-full p-2 border-2 border-white me-2 ">
              <FaTwitter />
            </div>
            <div className="iconContainer   rounded-full p-2 border-2 border-white me-2 ">
              <FaLinkedin />
            </div>
            <div className="iconContainer   rounded-full p-2 border-2 border-white me-2 ">
              <CiGlobe />
            </div>
          </div>
        </div>
        <div className="col3 text-white space-y-4">
          <h1 className="text-2xl font-extrabold">ABOUT FREELANCER</h1>
          <p className=" text-center">
            Freelance is a free to use, licensed Bootstrap theme created by
            Route
          </p>
        </div>
      </div>
      <div className=" w-full bg-[#1A252F] p-7 text-center text-white">
        Copyright © Your Website 2021
      </div>
    </>
  );
}

export default Footer;
