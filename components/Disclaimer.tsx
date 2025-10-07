
import React from 'react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="mt-6 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md shadow-sm" role="alert">
      <div className="flex">
        <div className="py-1">
          <svg className="fill-current h-6 w-6 text-yellow-500 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-4a1 1 0 01-2 0V9a1 1 0 112 0v5zm2-10a1 1 0 11-2 0 1 1 0 012 0z"/>
          </svg>
        </div>
        <div>
          <p className="font-bold">Please Note</p>
          <p className="text-sm">Your changes are not saved to a server and will be lost if you refresh the page. This is a simple, temporary tracker.</p>
        </div>
      </div>
    </div>
  );
};
