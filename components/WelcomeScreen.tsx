
import React from 'react';

interface WelcomeScreenProps {
    onGetStarted: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-8 rounded-2xl shadow-2xl text-center max-w-lg mx-auto animate-fade-in-scale">
                <i className="fas fa-seedling text-6xl text-green-200 mb-4 drop-shadow-lg"></i>
                <h2 className="text-4xl font-extrabold mb-3">مرحباً بك في تطبيق تصميم شبكات الري</h2>
                <p className="text-lg mb-8 text-green-100">
                    أداة شاملة لمساعدتك في تصميم وحساب شبكات الري بالتنقيط والرش بكفاءة ودقة.
                </p>
                <button 
                    onClick={onGetStarted} 
                    className="bg-white text-green-700 font-bold py-3 px-10 rounded-full text-lg hover:bg-green-100 hover:scale-105 transform transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-green-200"
                >
                    ابدأ الآن <i className="fas fa-arrow-left mr-2"></i>
                </button>
            </div>
        </div>
    );
};

export default WelcomeScreen;
