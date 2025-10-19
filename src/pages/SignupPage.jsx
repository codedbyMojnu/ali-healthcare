import AuthForm from "../components/auth/AuthForm";

export default function SignupPage() {
  return (
    <div className="mx-auto w-full max-w-md">
      <AuthForm mode="signup" />
    </div>
  );
}
