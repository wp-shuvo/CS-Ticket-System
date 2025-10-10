import React from 'react';
import { Link } from 'react-router';

const Installation = () => {
  return (
    <div className="text-center py-10 md:py-14 lg:py-18">
      <h1 className="text-xl md:text-3xl lg:text-5xl font-bold">
        Your Installed{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-tr from-[#632ee3] to-[#9f62f2]">
          Apps
        </span>{' '}
      </h1>
      <p className="text-md text-[#627382] font-medium w-[92%] mx-auto my-5 md:text-lg lg:text-xl">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="flex justify-between items-center mx-auto max-sm:w-[95%] lg:px-[335px] mt-4">
        {/* found apps ==>> */}
        <p className="text-lg md:text-xl lg:text-xl font-bold">()Apps Found</p>

        {/* sort by */}
        <div className="dropdown dropdown-hover">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By Size 🢛
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <Link>Small to Big</Link>
            </li>
            <li>
              <Link>Big to Small</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Installation;
