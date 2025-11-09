import React, { useContext } from 'react';
import { GlobalState } from '../context/GlobalCOntext';

function Toast() {
    const { alertMsg } = useContext(GlobalState)
    return (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-up">
            {alertMsg}
        </div>
    );
}

export default Toast;
