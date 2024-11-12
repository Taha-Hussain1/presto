import React from 'react';

function AuthContainer({ children }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-4 bg-white rounded-lg shadow-md">
        {children}
      </div>
    </div>
  );
}

export default AuthContainer;