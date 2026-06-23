
import React, { useState } from 'react';
import DripIrrigation from './components/DripIrrigation';
import SprinklerIrrigation from './components/SprinklerIrrigation';
import WelcomeScreen from './components/WelcomeScreen';

type Tab = 'drip' | 'sprinkler';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('drip');
    const [showWelcome, setShowWelcome] = useState<boolean>(!sessionStorage.getItem('welcomeScreenShown'));

    const handleGetStarted = () => {
        sessionStorage.setItem('welcomeScreenShown', 'true');
        setShowWelcome(false);
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'drip':
                return <DripIrrigation />;
            case 'sprinkler':
                return <SprinklerIrrigation />;
            default:
                return null;
        }
    };

    const getTabClass = (tabName: Tab) => {
        return `flex-1 text-center py-3 px-4 font-bold rounded-t-lg transition-colors duration-300 ${
            activeTab === tabName
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-green-700 hover:bg-green-100'
        }`;
    };

    if (showWelcome) {
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
    }

    return (
        <div className="container mx-auto mt-4 p-4 bg-gray-50 min-h-screen animate-fade-in">
            <header className="text-center p-5 bg-green-100 rounded-lg mb-6 shadow-md">
                <h1 className="text-4xl font-bold text-green-800">تطبيق تصميم وحساب شبكات الري بالتنقيط والرش</h1>
                <p className="text-lg text-green-700 mt-2">جـ🎓✨ـــوٌو'_Eng</p>
            </header>

            <div className="flex border-b-2 border-green-600 mb-6">
                <button
                    className={getTabClass('drip')}
                    onClick={() => setActiveTab('drip')}
                >
                    <i className="fas fa-tint ml-2"></i> الري بالتنقيط
                </button>
                <button
                    className={getTabClass('sprinkler')}
                    onClick={() => setActiveTab('sprinkler')}
                >
                    <i className="fas fa-shower ml-2"></i> الري بالرش
                </button>
            </div>

            <main>
                {renderTabContent()}
            </main>

            <footer className="mt-8 text-center">
                 <p className="text-sm text-gray-500">
                    جـ♥ـــوٌو'_Eng
                </p>
            </footer>
        </div>
    );
};

export default App;
