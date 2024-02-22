import { CircularProgress } from '@mui/material';
import React from 'react';

interface ISpinnerProps {
    color?: 'primary' | 'secondary' | 'inherit';
}

const Spinner: React.FC<ISpinnerProps> = ({ color = 'primary' }) => {
    return (
        <div className="loader-wrapper h-[100vh] w-[100vw] grid place-items-center">
            <CircularProgress color={color} thickness={3} size={44} />
        </div>
    );
};

export default Spinner;
