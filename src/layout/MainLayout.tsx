import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface IMainLayoutProps {
    children?: React.ReactNode;
}

const MainLayout: React.FC<IMainLayoutProps> = ({ children }) => {
    return (
        <div className="grid grid-cols-[250px_1fr] main-layout">
            <Sidebar />
            <div className='px-5 py-2'>
                <Header />
                <main className='main-section mt-4'>
                    {children}
                </main>
            </div>
        </div >
    );
};

export default MainLayout;
