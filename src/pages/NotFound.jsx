import { Link } from "react-router-dom";
export default function NotFound() { return <div className="not-found"><strong>404</strong><h1>Page not found</h1><p>The page you are looking for does not exist.</p><Link className="btn primary" to="/">Back to dashboard</Link></div>; }
