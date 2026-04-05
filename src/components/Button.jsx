import { useMemo, useState } from 'react';

const Button = ({ children, onClick, className = '', ...props }) => {
  const [count, setCount] = useState(0);
  const displayCount = 'Count la:' + count;
  function updateCount() {
    setCount(count + 1);
  }
  return (
    <>
      <button
        className={`btn ${className}`.trim()}
        onClick={updateCount}
        {...props}
      >
        {children}
      </button>
      <h1>{displayCount}</h1>
    </>
  );
};

export default Button;
