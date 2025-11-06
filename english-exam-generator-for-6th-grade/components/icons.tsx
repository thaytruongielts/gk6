
import React from 'react';

export const DogLeashSign: React.FC = () => (
    <div className="w-40 h-40 p-2 border-4 border-red-500 rounded-full flex flex-col justify-center items-center text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 16.2c-1 .8-2.33.8-3.33 0S11 14.53 11 13.5s.67-2.17 1.67-2.17S14 12.47 14 13.5V15a2 2 0 1 1-4 0V5.5a2.5 2.5 0 0 1 5 0V15"/>
            <path d="M12 18.5c-2.28 0-4.12-.78-4.12-1.75 0-.97 1.84-1.75 4.12-1.75s4.12.78 4.12 1.75c0 .97-1.84 1.75-4.12 1.75Z"/>
            <path d="M18.5 22a2.5 2.5 0 0 1-5 0V15a2.5 2.5 0 0 1 5 0Z"/>
        </svg>
        <p className="text-xs font-bold font-sans mt-2 text-slate-800">DOGS ON LEASH</p>
    </div>
);

export const NoHuntingSign: React.FC = () => (
    <div className="w-40 h-40 p-2 border-4 border-red-500 rounded-full flex flex-col justify-center items-center text-center relative">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-slate-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 12 5.4-8.2c.4-.6 1-.9 1.6-.9h4c.6 0 1.2.3 1.6.9L21 12"/>
            <path d="M3 12v3c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4v-3"/>
            <path d="M19 12V7.5"/>
            <path d="M5 12V7.5"/>
            <path d="M12 19.5V12"/>
            <path d="M18.5 7.5a2 2 0 1 1-4 0"/>
        </svg>
        <p className="text-xs font-bold font-sans mt-1 text-slate-800">NO HUNTING</p>
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <svg className="w-36 h-36 text-red-500 opacity-90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 10L90 90" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
            </svg>
        </div>
    </div>
);
