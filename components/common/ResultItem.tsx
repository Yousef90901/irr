
import React from 'react';

interface ResultItemProps {
    label: string;
    value: string | number;
}

const ResultItem: React.FC<ResultItemProps> = ({ label, value }) => {
    return (
        <div className="flex justify-between items-center border-b border-dashed border-gray-300 py-2 last:border-b-0">
            <span className="text-gray-600">{label}</span>
            <span className="font-bold text-green-700 text-lg">{value}</span>
        </div>
    );
};

export default ResultItem;
