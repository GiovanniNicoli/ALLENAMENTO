import React from 'react';
import type { Participant, Session } from './types';

export const PARTICIPANTS: Participant[] = [
  { id: 1, name: 'Alba Andrea' },
  { id: 2, name: 'Battistello Aurora' },
  { id: 3, name: 'Bisconti Nicolò' },
  { id: 4, name: 'Bressan Leonardo' },
  { id: 5, name: 'Bressan Pietro' },
  { id: 6, name: 'Beccaro Matteo' },
  { id: 7, name: 'Beccaro Nicolò' },
  { id: 8, name: 'Campagnolo Anna' },
  { id: 9, name: 'Cattelan Anna' },
  { id: 10, name: 'Chemello Davide' },
  { id: 11, name: 'Comparin Aurora' },
  { id: 12, name: 'Comparin Alice' },
  { id: 13, name: 'Cristofari Giuseppe' },
  { id: 14, name: 'Dal Lago Anna' },
  { id: 15, name: 'Dal Lago Elena' },
  { id: 16, name: 'Dalla Fontana Anna' },
  { id: 17, name: 'Dalla Fontana Ivan' },
  { id: 18, name: 'Farina Eleonora' },
  { id: 19, name: 'Farina Davide' },
  { id: 20, name: 'Fontana Maria' },
  { id: 21, name: 'Frigo Ugo' },
  { id: 22, name: 'Gnata Massimo' },
  { id: 23, name: 'Gigante Andrea' },
  { id: 24, name: 'Leoni Giacomo' },
  { id: 25, name: 'Lievore Leonardo' },
  { id: 26, name: 'Lora Lora Keury Johan' },
  { id: 27, name: 'Marozin Alessandro' },
  { id: 28, name: 'Mattassoni Stefano' },
  { id: 29, name: 'Michelon Fabio' },
  { id: 30, name: 'Miotti Guido' },
  { id: 31, name: 'Miotti Roberto Angelo' },
  { id: 32, name: 'Munerato Michele' },
  { id: 33, name: 'Nicoli Giovanni' },
  { id: 34, name: 'Pasin Simone' },
  { id: 35, name: 'Pozzan Chiara' },
  { id: 36, name: 'Prandina Achille' },
  { id: 37, name: 'Radin Martina' },
  { id: 38, name: 'Rigo Samuel' },
  { id: 39, name: 'Rigon Pietro' },
  { id: 40, name: 'Rodighiero Mariano' },
  { id: 41, name: 'Sartori Andrea' },
  { id: 42, name: 'Sciessere Stefania' },
  { id: 43, name: 'Sesso Anna Chiara' },
  { id: 44, name: 'Sesso Filipo' },
  { id: 45, name: 'Simonato Letizia' },
  { id: 46, name: 'Simonato Massimo' },
  { id: 47, name: 'Simonato Maria Lucia' },
  { id: 48, name: 'Tiago' },
  { id: 49, name: 'Tolomeo' },
  { id: 50, name: 'Valerio Luca' },
  { id: 51, name: 'Valerio Lucia' },
  { id: 52, name: 'Vettori Cesare' },
  { id: 53, name: 'Vettori Mattia' },
  { id: 54, name: 'Vettori Sofia' },
  { id: 55, name: 'Zanazzo Luca' },
];

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);


export const SESSIONS: Session[] = [
  {
    id: 'mon-evening',
    day: 'Monday',
    time: 'Evening',
    icon: <CalendarIcon />,
  },
  {
    id: 'tue-evening',
    day: 'Tuesday',
    time: 'Evening',
    icon: <CalendarIcon />,
  },
  {
    id: 'sat-morning',
    day: 'Saturday',
    time: 'Morning',
    icon: <CalendarIcon />,
  },
];