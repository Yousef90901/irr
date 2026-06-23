
import React from 'react';

interface ResultCardProps {
    title: string;
    children: React.ReactNode;
    fullWidth?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, children, fullWidth = false }) => {
    return (
        <div className={`bg-green-50/50 border-r-4 border-green-600 rounded-lg p-5 shadow-sm ${fullWidth ? 'md:col-span-2' : ''}`}>
            <h4 className="text-xl font-bold text-green-800 mb-3 pb-2 border-b border-green-200">{title}</h4>
            <div className="space-y-2">
                {children}
            </div>
        </div>
    );
};

export default ResultCard;
