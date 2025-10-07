import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl font-bold text-slate-900 tracking-tight sm:text-5xl">
        Training Attendance Calendar
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Update attendance in the calendar below. This link is shareable and updates in real-time for everyone.
      </p>
    </header>
  );
};
