const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div
      className={`feature-card ${hover ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
