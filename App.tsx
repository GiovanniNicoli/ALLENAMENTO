
import React, { useState, useCallback, useEffect } from 'react';
import { SESSIONS, PARTICIPANTS } from './constants';
import type { AttendanceState, Session } from './types';
import { Header } from './components/Header';
import { db } from './firebase-config';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { Calendar } from './components/Calendar';
import { getWeekIdForDate, getWeeksForMonth } from './utils/date';
import { AttendanceModal } from './components/AttendanceModal';

const initializeAttendanceForSession = (): { [participantId: number]: boolean } => {
  const initialState: { [participantId:number]: boolean } = {};
  PARTICIPANTS.forEach(participant => {
    initialState[participant.id] = true; // Default to attending
  });
  return initialState;
}

const initializeWeekAttendance = (): AttendanceState => {
    const initialState: AttendanceState = {};
    SESSIONS.forEach(session => {
      initialState[session.id] = initializeAttendanceForSession();
    });
    return initialState;
};

type SelectedSession = {
  date: Date;
  session: Session;
};

const App: React.FC = () => {
  // Store attendance keyed by weekId, e.g., "2024-W28"
  const [attendance, setAttendance] = useState<{ [weekId: string]: AttendanceState }>({});
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSession, setSelectedSession] = useState<SelectedSession | null>(null);


  useEffect(() => {
    // A simple check to see if firebase config is populated from environment variables
    if (db.app.options.projectId === 'MISSING_IN_ENV') {
        setError("Firebase is not configured. Add your Firebase project credentials as environment variables in your hosting provider's settings to connect to the database.");
        setIsLoading(false);
        return;
    }

    setIsLoading(true);
    const weeksInView = getWeeksForMonth(currentDate);
    const unsubs: (() => void)[] = [];

    const activeSubscriptions = new Set<string>();

    weeksInView.forEach(weekId => {
      if (activeSubscriptions.has(weekId)) return;
      activeSubscriptions.add(weekId);
      
      const docRef = doc(db, 'attendance', weekId);
      const unsubscribe = onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          setAttendance(prev => ({ ...prev, [weekId]: docSnap.data() as AttendanceState }));
        } else {
          console.log(`No document for ${weekId}. It will be created on first edit.`);
          const defaultWeekData = initializeWeekAttendance();
           // Automatically create the week's document in Firestore if it doesn't exist.
          setDoc(docRef, defaultWeekData);
          setAttendance(prev => ({ ...prev, [weekId]: defaultWeekData }));
        }
      }, (err) => {
          console.error(`Firebase read failed for ${weekId}: `, err);
          setError("Could not connect to the database. Please check your Firebase configuration and internet connection.");
      });
      unsubs.push(unsubscribe);
    });

    setIsLoading(false);
    
    return () => {
      unsubs.forEach(unsub => unsub());
    };
  }, [currentDate]);

  const handleAttendanceChange = useCallback(async (sessionId: string, participantId: number, isAttending: boolean) => {
    if (!selectedSession) return;

    const { date } = selectedSession;
    const weekId = getWeekIdForDate(date);
    
    // Create a deep copy to avoid direct state mutation.
    const newAttendance = JSON.parse(JSON.stringify(attendance));
    
    if (!newAttendance[weekId]) newAttendance[weekId] = initializeWeekAttendance();
    if (!newAttendance[weekId][sessionId]) newAttendance[weekId][sessionId] = initializeAttendanceForSession();
    
    newAttendance[weekId][sessionId][participantId] = isAttending;
    
    setAttendance(newAttendance); // Optimistic UI update

    try {
      const docRef = doc(db, 'attendance', weekId);
      await setDoc(docRef, newAttendance[weekId]);
      // FIX: Added missing opening brace for the catch block which was causing multiple errors.
    } catch (err) {
      console.error("Error updating document: ", err);
      setError("Failed to save changes. Please check your connection and try again.");
    }
  }, [attendance, selectedSession]);
  
  if (error) {
    return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8 text-center">
                <h1 className="text-2xl font-bold text-red-700 mb-4">Configuration Error</h1>
                <p className="text-slate-600">{error}</p>
                <p className="text-slate-500 text-sm mt-4">This app requires a Firebase project to store data. After pushing to GitHub, deploy to a service like Vercel or Netlify and add your Firebase credentials as environment variables in the project settings.</p>
            </div>
        </div>
    );
  }

  const handleSessionClick = (date: Date, session: Session) => {
    setSelectedSession({ date, session });
  };

  const handleCloseModal = () => {
    setSelectedSession(null);
  };
  
  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <main className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        <Header />
        <Calendar
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            attendance={attendance}
            onSessionClick={handleSessionClick}
            isLoading={isLoading}
        />
      </main>
      {selectedSession && (
          <AttendanceModal 
            session={selectedSession.session}
            date={selectedSession.date}
            attendanceForSession={(attendance[getWeekIdForDate(selectedSession.date)]?.[selectedSession.session.id]) || {}}
            onAttendanceChange={handleAttendanceChange}
            onClose={handleCloseModal}
          />
      )}
    </div>
  );
};

export default App;
