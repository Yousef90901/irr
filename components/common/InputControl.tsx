
import React from 'react';

interface InputControlProps {
    id: string;
    label: string;
    value: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    unit?: string;
    error?: string;
    min?: number;
    max?: number;
}

const InputControl: React.FC<InputControlProps> = ({ id, label, value, onChange, unit, error, min, max }) => {
    return (
        <div className="mb-3">
            <label htmlFor={id} className="block font-bold mb-1 text-gray-700 required-field after:content-['*'] after:text-red-500 after:mr-1">
                {label}
            </label>
            <div className="flex items-center">
                <input
                    type="number"
                    id={id}
                    value={value}
                    onChange={onChange}
                    min={min}
                    max={max}
                    className={`w-full p-2 border rounded-md transition-colors duration-200 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'} focus:border-green-500 focus:ring-1 ${unit ? 'rounded-r-none' : ''}`}
                />
                {unit && (
                    <span className="input-group-text bg-green-600 text-white font-bold p-2 rounded-l-md border border-green-600">
                        {unit}
                    </span>
                )}
            </div>
            {error && <div className="text-red-600 text-sm mt-1">{error}</div>}
        </div>
    );
};

export default InputControl;
