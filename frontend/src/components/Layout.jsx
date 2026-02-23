import React from 'react';
import Navbar from './Navbar.jsx';
export default function Layout({children}){return (<div className='min-h-screen'><Navbar/><main className='max-w-6xl mx-auto px-3 md:px-6 py-4'>{children}</main><footer className='text-center text-xs text-slate-500 py-8'>Water Quality Monitoring • Senior Thesis</footer></div>);}
