import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface IMainLayoutProps {
    children?: React.ReactNode;
}

const MainLayout: React.FC<IMainLayoutProps> = ({ children }) => {
    return (
        <div className="main-layout">
            <Sidebar />
            <div className='right-side-component'>
                <Header />
                <main className='main-section mt-4'>
                    {children}
                </main>
            </div>
        </div >
    );
};

export default MainLayout;
