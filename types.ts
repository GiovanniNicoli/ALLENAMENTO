// FIX: Import `ReactElement` for use as a type for React components.
import type { ReactElement } from 'react';

export interface Participant {
  id: number;
  name: string;
}

export interface Session {
  id: string;
  day: string;
  time: string;
  // FIX: Use `ReactElement` instead of `JSX.Element` to fix "Cannot find namespace 'JSX'" error.
  icon: ReactElement;
}

export interface AttendanceState {
  [sessionId: string]: {
    [participantId: number]: boolean;
  };
}
