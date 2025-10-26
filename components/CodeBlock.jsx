import React, { useEffect, useState } from 'react';

function CodeBlock({ code, language = 'javascript' }) {
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    // Trigger Prism highlighting
    if (window.Prism) {
      window.Prism.highlightAll();
    }
  }, [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleRun = () => {
    setIsRunning(true);
    // Simulate running code
    setTimeout(() => {
      setIsRunning(false);
      // You could integrate with code execution services here
      alert('Code execution simulation complete! 🎉\n(In a real implementation, this would execute the code safely)');
    }, 2000);
  };

  const canRun = ['javascript', 'python', 'bash', 'sql'].includes(language.toLowerCase());

  return (
    <div className="relative group animate-fade-in-up my-3 w-full overflow-hidden">
      <div className="flex items-center justify-between bg-gray-800 px-3 py-2 rounded-t-lg border-b border-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300 font-mono">
            {language}
          </span>
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {canRun && (
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-1 px-2 py-1 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 rounded text-xs text-white transition-all duration-200 hover-scale disabled:cursor-not-allowed btn-mobile"
            >
              {isRunning ? (
                <>
                  <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="hidden sm:inline">Running...</span>
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M15 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="hidden sm:inline">Run</span>
                </>
              )}
            </button>
          )}
          
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-gray-200 transition-all duration-200 hover-scale btn-mobile"
          >
            {copied ? (
              <>
                <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="bg-gray-900 rounded-b-lg overflow-auto animate-code-glow">
        <pre className="!m-0 !bg-transparent p-3 text-sm overflow-x-auto">
          <code className={`language-${language} !bg-transparent`} style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}

window.CodeBlock = CodeBlock;