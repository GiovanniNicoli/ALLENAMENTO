import React from 'react';
import { SESSIONS } from '../constants';
import type { Session, AttendanceState } from '../types';
import { getMonthName, DAYS_OF_WEEK_NAMES } from '../utils/date';

interface CalendarProps {
    currentDate: Date;
    setCurrentDate: (date: Date) => void;
    attendance: { [weekId: string]: AttendanceState };
    onSessionClick: (date: Date, session: Session) => void;
    isLoading: boolean;
}

const CalendarHeader: React.FC<{
    currentDate: Date;
    onPrevMonth: () => void;
    onNextMonth: () => void;
    onToday: () => void;
}> = ({ currentDate, onPrevMonth, onNextMonth, onToday }) => (
    <div className="flex items-center justify-between mb-4">
        <button onClick={onPrevMonth} aria-label="Previous month" className="p-2 rounded-full hover:bg-slate-200 transition-colors">
            <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        <div className="text-center">
            <h2 className="text-xl font-bold text-slate-800">{getMonthName(currentDate.getMonth())} {currentDate.getFullYear()}</h2>
        </div>
        <div className="flex items-center space-x-2">
             <button onClick={onToday} className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 transition-colors">
                Today
            </button>
            <button onClick={onNextMonth} aria-label="Next month" className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    </div>
);

const DayCell: React.FC<{
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    sessions: Session[];
    onSessionClick: (date: Date, session: Session) => void;
}> = ({ date, isCurrentMonth, isToday, sessions, onSessionClick }) => {
    const baseClasses = "relative p-2 h-28 flex flex-col";
    const currentMonthClasses = isCurrentMonth ? "bg-white" : "bg-slate-50 text-slate-400";
    const todayClasses = isToday ? "font-bold text-indigo-600" : "";

    return (
        <div className={`${baseClasses} ${currentMonthClasses}`}>
            <span className={`text-sm ${todayClasses}`}>{date.getDate()}</span>
            {isCurrentMonth && (
                <div className="mt-1 space-y-1 overflow-y-auto">
                    {sessions.map(session => (
                        <button 
                            key={session.id}
                            onClick={() => onSessionClick(date, session)}
                            className="w-full text-left text-xs p-1 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition-colors truncate"
                        >
                            {session.time}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};


export const Calendar: React.FC<CalendarProps> = ({ currentDate, setCurrentDate, attendance, onSessionClick, isLoading }) => {
    
    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startDayOfWeek = firstDayOfMonth.getDay() === 0 ? 6 : firstDayOfMonth.getDay() - 1; // 0 for Monday, 6 for Sunday
    
    const days = [];
    // Days from previous month
    for (let i = startDayOfWeek; i > 0; i--) {
        const date = new Date(firstDayOfMonth);
        date.setDate(date.getDate() - i);
        days.push({ date, isCurrentMonth: false });
    }

    // Days of current month
    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
        const date = new Date(year, month, i);
        days.push({ date, isCurrentMonth: true });
    }
    
    // Days from next month
    const endDayOfWeek = lastDayOfMonth.getDay() === 0 ? 6 : lastDayOfMonth.getDay() - 1;
    const daysToAdd = (7 - (days.length % 7)) % 7;

    for (let i = 1; i <= daysToAdd; i++) {
        const date = new Date(lastDayOfMonth);
        date.setDate(date.getDate() + i);
        days.push({ date, isCurrentMonth: false });
    }

    const today = new Date();
    const SESSIONS_BY_DAY = SESSIONS.reduce((acc, session) => {
        (acc[session.day] = acc[session.day] || []).push(session);
        return acc;
    }, {} as { [day: string]: Session[] });

    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];


    return (
        <div className="mt-8 bg-white p-4 rounded-lg shadow-lg">
            <CalendarHeader 
                currentDate={currentDate}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                onToday={handleToday}
            />
            {isLoading && <div className="text-center p-8 text-slate-500">Loading schedule...</div>}
            {!isLoading && (
                <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200">
                    {DAYS_OF_WEEK_NAMES.map(day => (
                        <div key={day} className="text-center p-2 text-sm font-semibold text-slate-500 bg-slate-100">{day}</div>
                    ))}
                    {days.map(({date, isCurrentMonth}) => {
                        const dayName = dayNames[date.getDay() === 0 ? 6 : date.getDay() - 1];
                        const sessionsForDay = SESSIONS_BY_DAY[dayName] || [];
                        const isToday = date.toDateString() === today.toDateString();
                        
                        return <DayCell 
                            key={date.toISOString()}
                            date={date}
                            isCurrentMonth={isCurrentMonth}
                            isToday={isToday}
                            sessions={sessionsForDay}
                            onSessionClick={onSessionClick}
                        />;
                    })}
                </div>
            )}
        </div>
    );
}
