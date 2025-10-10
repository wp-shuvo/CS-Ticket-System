import React from 'react';
import { useParams } from 'react-router';
import useApps from '../Hooks/useApps';
import downloadicon from '../assets/icon-downloads.png';
import ratingicon from '../assets/icon-ratings.png';
import reviewicon from '../assets/icon-review.png';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading, error } = useApps();
  const app = apps.find(p => p.id == id);
  console.log(app);
  if (loading) return <p>loadinnggggg........ </p>;

  const {
    title,
    companyName,
    description,
    downloads,
    ratingAvg,
    image,
    size,
    ratings,
    reviews,
  } = app;
  return (
    <div className="mx-auto p-10 md:p-14 lg:p-18">
      {' '}
      <div className=" grid grid-cols-12 content-center w-full gap-y-4 md:gap-y-0 gap-x-0 md:gap-x-10">
        {/* App Image */}
        <div className="col-span-12 md:col-span-4 lg:col-span-3 rounded-lg">
          <img
            src={image}
            alt="App Icon"
            className="lg:h-[350px] lg:w-[350px]"
          />
        </div>

        {/* App Details */}
        <div className="col-span-12 md:col-span-8">
          <h2 className="text-4xl font-bold text-gray-800">{title}</h2>
          <p className="text-xl font-bold text-gray-500">
            Developed by{' '}
            <a href="#" className="text-blue-600 hover:underline">
              {companyName}
            </a>
          </p>
          <hr className="text-[#ddd] my-7" />

          {/* Stats */}
          <div className="flex items-center gap-x-10 mt-4">
            {/* Downloads */}
            <div className="flex items-center gap-2">
              <div>
                <img src={downloadicon} alt="" />
                <p className="text-md font-semibold text-gray-500 my-2">
                  Downloads
                </p>
                <p className="text-4xl font-bold text-gray-800">{downloads}</p>
              </div>
            </div>

            {/* Ratings */}
            <div className="flex items-center gap-2">
              <div>
                <img src={ratingicon} alt="" />
                <p className="text-md font-semibold text-gray-500 my-2">
                  Average Ratings
                </p>
                <p className="text-4xl font-bold text-gray-800">{ratingAvg}</p>
              </div>
            </div>

            {/* Reviews */}
            <div className="flex items-center gap-2">
              <div>
                <img src={reviewicon} alt="" />
                <p className="text-md font-semibold text-gray-500 my-2">
                  Total Reviews
                </p>
                <p className="text-4xl font-bold text-gray-800">{reviews}</p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="mt-10 bg-[#00d390] text-white px-6 py-2 rounded-lg font-semibold">
            Install Now ({size} Mb)
          </button>
        </div>
      </div>
      <hr className="text-[#ddd] my-7 " />
      <div>
        <h5 className="text-2xl font-bold mb-6">Ratings</h5>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={ratings}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#FF9800"
              barSize={20}
              radius={[5, 5, 5, 5]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <hr className="text-[#ddd] my-7 " />
      <div>
        <h5 className="text-2xl font-bold mb-6">Description</h5>
        <p className="text-xl font-medium">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
