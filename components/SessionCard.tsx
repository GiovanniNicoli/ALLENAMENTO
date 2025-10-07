import React from 'react';
import type { Session, Participant } from '../types';
import { ParticipantItem } from './ParticipantItem';

interface SessionCardProps {
  session: Session;
  participants: Participant[];
  attendance: { [participantId: number]: boolean };
  onAttendanceChange: (sessionId: string, participantId: number, isAttending: boolean) => void;
}

export const SessionCard: React.FC<SessionCardProps> = ({ session, participants, attendance, onAttendanceChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-3 border-b border-slate-200">
        <div className="flex items-center">
          {session.icon}
          <div>
            <h2 className="text-md font-semibold text-slate-800">{session.time} Session</h2>
          </div>
        </div>
      </div>
      <ul className="divide-y divide-slate-100 p-1">
        {participants.map(participant => (
          <ParticipantItem
            key={participant.id}
            participant={participant}
            isAttending={attendance[participant.id] !== false}
            onToggle={(isAttending) => onAttendanceChange(session.id, participant.id, isAttending)}
          />
        ))}
      </ul>
    </div>
  );
};