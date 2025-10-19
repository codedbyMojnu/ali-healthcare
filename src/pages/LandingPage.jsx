import { Link } from "react-router";

export default function LandingPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-2">
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup Now</Link>
    </div>
  );
}
