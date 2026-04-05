const Button = ({ children, onClick, className = '', ...props }) => {
  return (
    <button className={`btn ${className}`.trim()} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
