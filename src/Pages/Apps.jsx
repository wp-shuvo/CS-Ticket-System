import React, { useState } from 'react';
import useApps from '../Hooks/useApps';
import AppCard from '../Components/AppCard';
import errorImage from '../assets/App-Error.png';
import { Link } from 'react-router';

const Apps = () => {
  const { apps } = useApps();
  const [search, setsearch] = useState('');
  const trem = search.trim().toLocaleUpperCase();
  const searchedApps = trem
    ? apps.filter(app => app.title.toLocaleUpperCase().includes(trem))
    : apps;

  console.log(apps, searchedApps);

  return (
    <div className="text-center bg-[#f5f5f5] py-8 md:py-10 lg:py-14">
      <h1 className="text-xl md:text-3xl lg:text-5xl font-bold">
        Our All{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-tr from-[#632ee3] to-[#9f62f2]">
          Applications
        </span>{' '}
      </h1>
      <p className="text-md text-[#627382] font-medium w-[92%] mx-auto my-5 md:text-lg lg:text-xl">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="flex justify-between items-center mx-auto max-sm:w-[95%] lg:px-[335px]">
        <p className="text-lg md:text-xl lg:text-2xl font-bold">
          ({searchedApps.length})Apps Found
        </p>

        {/* Search  */}
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              value={search}
              onChange={e => setsearch(e.target.value)}
              placeholder="Search Apps"
            />
          </label>
        </div>
      </div>

      {/* apps */}
      <div className="w-full flex flex-col items-center">
        {searchedApps.length > 0 ? (
          <div className="grid grid-cols-2  items-center justify-center  md:grid-cols-3 lg:grid-cols-4 lg:px-[80px]">
            {searchedApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className=" font-bold flex flex-col justify-center text-center items-center ">
            <img src={errorImage} alt="" />
            <h1 className="text-5xl text-red-600">Oops, App not found!</h1>
            <p className="mt-5 text-2xl ">
              The page you are looking for is not available.
            </p>
            <Link
              to="/"
              className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] text-white font-semibold px-10 py-5 mt-5"
            >
              Go Back!
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
