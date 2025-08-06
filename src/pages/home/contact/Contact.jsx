import React from "react";
import DarkStar from "../../../components/starDesign/DarkStar";

function Contact() {
  return (
    <>
      <div className="contactPage min-h-screen  pt-16 sm:pt-44 md:pt-32 px-4 sm:px-6 md:px-8 lg:px-12 pb-8 flex flex-col justify-center items-center gap-7 ">
        <h1 className="uppercase text-3xl font-extrabold">contact section</h1>
        <DarkStar />
        <div className="form gap-7 w-full flex flex-col">
          <input
            type="text"
            placeholder="userName"
            name="userName"
            className="border-b-2 focus:outline-0 mb-4"
          />
          <input
            type="text"
            placeholder="userAge"
            name="userAge"
            className="border-b-2 focus:outline-0 mb-4"
          />
          <input
            type="email"
            placeholder="userEmail"
            name="userEmail"
            className="border-b-2 focus:outline-0 mb-4"
          />
          <input
            type="password"
            placeholder="userPassword"
            name="userPassword"
            className="border-b-2 focus:outline-0 mb-4"
          />
          <button
            type="button"
            className="p-2 bgmain text-white w-fit rounded-2xl"
          >
            Send Massege
          </button>
        </div>
      </div>
    </>
  );
}

export default Contact;
