import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';

const Logo = ({ height, className = '', to = '/' }) => {
  const content = (
    <img
      src={logoImg}
      alt="Jade Logo"
      style={height ? { height: `${height}px`, width: 'auto', objectFit: 'contain' } : { width: 'auto', objectFit: 'contain' }}
      className={className}
    />
  );

  if (to) {
    return (
      <Link to={to} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
