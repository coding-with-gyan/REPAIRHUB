import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <Link to="/" className={`text-lg font-bold tracking-tight text-foreground ${className}`}>
      repair<span className="text-primary">hub</span>
    </Link>
  );
};

export default Logo;
