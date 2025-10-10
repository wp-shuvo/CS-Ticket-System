import React from 'react';
import downloadLogo from '../assets/icon-downloads.png';
import starLogo from '../assets/icon-ratings.png';

const AppCard = ({ app }) => {
  console.log(app);

  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-72 p-4">
        <div className="mb-4">
          <img
            className="w-full rounded-4xl shadow-sm"
            src={app.image}
            alt=""
          />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {app.title}
        </h3>

        {/* Stats Row */}
        <div className="flex justify-between items-center px-4">
          {/* Downloads */}
          <div className="flex items-center gap-1 bg-green-50 text-green-500 px-2 py-1 rounded-md text-sm font-medium">
            <img className="w-[15px]" src={downloadLogo} alt="" />
            <span>{app.downloads}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 bg-orange-50 text-orange-500 px-2 py-1 rounded-md text-sm font-medium">
            <img className="w-[13px]" src={starLogo} alt="" />
            <span>{app.ratingAvg}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
