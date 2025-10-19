import AuthForm from "../components/auth/AuthForm";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md">
      <AuthForm mode="login" />
    </div>
  );
}
