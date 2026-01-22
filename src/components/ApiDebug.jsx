import React from 'react';

export default function ApiDebug() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [apiStatus, setApiStatus] = React.useState('unknown');

  React.useEffect(() => {
    async function checkApiStatus() {
      try {
        const response = await fetch('/api/health');
        if (response.ok) {
          setApiStatus('connected');
        } else {
          setApiStatus('error');
        }
      } catch (error) {
        setApiStatus('disconnected');
      }
    }

    checkApiStatus();
    const interval = setInterval(checkApiStatus, 5000); // Check every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (apiStatus) {
      case 'connected': return 'bg-green-500';
      case 'error': return 'bg-yellow-500';
      case 'disconnected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch (apiStatus) {
      case 'connected': return 'API Connected';
      case 'error': return 'API Error';
      case 'disconnected': return 'API Disconnected';
      default: return 'Checking...';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <div className={`w-2 h-2 rounded-full ${getStatusColor()}`}></div>
          <span className="text-gray-700 dark:text-gray-300">{getStatusText()}</span>
        </button>
        
        {isOpen && (
          <div className="px-3 pb-3 text-xs text-gray-600 dark:text-gray-400">
            <div>Backend: http://localhost:3001</div>
            <div>Status: {apiStatus}</div>
          </div>
        )}
      </div>
    </div>
  );
}