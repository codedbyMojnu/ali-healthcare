import ProfileData from "../components/profile/ProfileData";

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="grid gap-6 md:grid-cols-2">
        <ProfileData />
      </div>
    </div>
  );
}
