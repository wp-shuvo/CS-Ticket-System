import React from 'react';
import { Link } from 'react-router';
import GooglePlay from '../assets/playstorelogo.png';
import AppStore from '../assets/appstore.png';
import hero from '../assets/hero.png';

const HeroSection = () => {
  return (
    <div className="bg-[#f5f5f5] text-center py-10 md:py-14 lg:py-18">
      <h1 className="text-7xl font-bold max-sm:text-5xl max-md:text-6xl">
        We Build <br />{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-tr from-[#632ee3] to-[#9f62f2]">
          Productive
        </span>{' '}
        Apps
      </h1>
      <p className="text-md text-[#627382] font-medium w-[92%] mx-auto my-5 md:text-lg lg:text-xl">
        At NexaStore , we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting. <br /> Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>

      {/* Play Store and App Store btn==> */}
      <div className="flex justify-center items-center gap-x-3 mb-10">
        <Link
          to="https://play.google.com/"
          className="btn btn-outline font-semibold text-xl px-5 py-3"
        >
          <img className="w-[25px]" src={GooglePlay} alt="" /> Google Play
        </Link>
        <Link
          to="https://www.apple.com/app-store/"
          className="btn btn-outline font-semibold text-xl px-5 py-3"
        >
          <img className="w-[25px]" src={AppStore} alt="" /> App Store
        </Link>
      </div>
      <img className="mx-auto max-sm:w-[90%]" src={hero} alt="" />
      <div className="bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] mb-4 md:mb-7 lg:mb-10 lg p-5 md:p-9 lg:p-20 text-white">
        <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl mb-4 md:mb-7 lg:mb-10">
          Trusted by Millions, Built for You
        </h2>

        {/* trusted by */}
        <div className="flex justify-center items-center gap-x-10 flex-wrap">
          <div className="p-5">
            <p className="text-md font-medium">Total Downloads</p>
            <h5 className="text-6xl font-extrabold my-3">29.6M</h5>
            <p className="text-md font-medium">21% more than last month</p>
          </div>
          <div className="p-5">
            <p className="text-md font-medium">Total Reviews</p>
            <h5 className="text-6xl font-extrabold my-3">906K</h5>
            <p className="text-md font-medium">46% more than last month</p>
          </div>
          <div className="p-5">
            <p className="text-md font-medium">Active Apps</p>
            <h5 className="text-6xl font-extrabold my-3">132+</h5>
            <p className="text-md font-medium">31 more will Launch</p>
          </div>
        </div>
        {/*  */}
      </div>
    </div>
  );
};

export default HeroSection;
