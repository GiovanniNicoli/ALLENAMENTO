import React from 'react';
import type { Participant } from '../types';

interface ParticipantItemProps {
  participant: Participant;
  isAttending: boolean;
  onToggle: (isAttending: boolean) => void;
}

export const ParticipantItem: React.FC<ParticipantItemProps> = ({ participant, isAttending, onToggle }) => {
  const checkboxId = `participant-${participant.id}-${Math.random()}`;
  return (
    <li className="p-2 hover:bg-slate-50 transition-colors duration-200 rounded-md">
      <label htmlFor={checkboxId} className="flex items-center justify-between cursor-pointer">
        <span className={`text-sm text-slate-700 ${!isAttending ? 'line-through text-slate-400' : ''}`}>
          {participant.name}
        </span>
        <input
          id={checkboxId}
          type="checkbox"
          checked={isAttending}
          onChange={(e) => onToggle(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
      </label>
    </li>
  );
};