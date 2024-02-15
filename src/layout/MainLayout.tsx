import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface IMainLayoutProps {
    children?: React.ReactNode;
}

const MainLayout: React.FC<IMainLayoutProps> = ({ children }) => {
    return (
        <div className="container">
            <Sidebar />
            <Header />
            <main className='main-section'>
                {children}
            </main>
        </div >
    );
};

export default MainLayout;
