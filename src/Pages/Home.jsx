import React from 'react';
import useApps from '../Hooks/useApps';
import AppCard from '../Components/AppCard';
import { Link } from 'react-router';
import HeroSection from '../Components/HeroSection';

const Home = () => {
  const { apps, loading, error } = useApps();
  const featuredApps = apps.slice(0, 8);

  console.log(apps, featuredApps);
  return (
    <div className="text-center bg-[#f5f5f5]">
      <HeroSection />
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 lg:mb-4">
        Trending{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-tr from-[#632ee3] to-[#9f62f2]">
          Apps
        </span>
      </h2>
      <p className="text-[16px] font-medium text-[#627382] w-[95%] mx-auto max-sm:text-[14px]">
        Explore All Trending Apps on the Market developed by us
      </p>

      {/* tranding apps ==>> */}

      <div className="w-full flex flex-col items-center my-10">
        <div className="grid grid-cols-2  items-center justify-center  md:grid-cols-3 lg:grid-cols-4 lg:px-[80px]">
          {featuredApps.map(app => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
      <Link
        to="/apps"
        className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] text-white font-semibold px-10 py-5 mb-5"
      >
        Show All
      </Link>
    </div>
  );
};

export default Home;
