import React from 'react';

function AuthButton({ type = 'button', children, onClick, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-700 ${className}`}
    >
      {children}
    </button>
  );
}

export default AuthButton;