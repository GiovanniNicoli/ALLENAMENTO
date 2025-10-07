import React from 'react';
import type { Session } from '../types';
import { ParticipantItem } from './ParticipantItem';
import { PARTICIPANTS } from '../constants';

interface AttendanceModalProps {
  session: Session;
  date: Date;
  attendanceForSession: { [participantId: number]: boolean };
  onAttendanceChange: (sessionId: string, participantId: number, isAttending: boolean) => void;
  onClose: () => void;
}

export const AttendanceModal: React.FC<AttendanceModalProps> = ({ session, date, attendanceForSession, onAttendanceChange, onClose }) => {
    
    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <div>
                        <h2 id="modal-title" className="text-lg font-bold text-slate-800">{session.day} {session.time} Session</h2>
                        <p className="text-sm text-slate-500">{date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <button onClick={onClose} aria-label="Close" className="p-1 rounded-full hover:bg-slate-200 transition-colors">
                         <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <ul className="p-4 max-h-96 overflow-y-auto">
                    {PARTICIPANTS.map(participant => (
                        <ParticipantItem
                            key={participant.id}
                            participant={participant}
                            isAttending={attendanceForSession[participant.id] !== false} // Default to true if not set
                            onToggle={(isAttending) => onAttendanceChange(session.id, participant.id, isAttending)}
                        />
                    ))}
                </ul>
                <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
                    <button 
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};
