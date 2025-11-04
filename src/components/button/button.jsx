import './button.css';

function Button({ type = '', text = '', size = '', action = () => {} }) {
  const className = `btn-react ${type} ${size}`;
  return (
    <button className={className} onClick={() => action()}>
      {text}
    </button>
  );
}

export default Button;