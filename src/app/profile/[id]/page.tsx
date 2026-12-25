import { Suspense } from "react";

type Props = {
  params: Promise<{ id: string }>;
};

export default function UserProfile({ params }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Profile Page</h1>

      <Suspense fallback={<p>Loading profile...</p>}>
        <ProfileDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProfileDetails({ params }: Props) {
  const { id } = await params;

  return (
    <p className="text-lg text-gray-700">
      Welcome to user profile!:
      <span className="text-blue-500">{id}</span>
    </p>
  );
}
