import { UserProfile } from "@clerk/nextjs";

export default function UserPage() {
  return <div className="flex h-screen justify-center items-center">
    <UserProfile />
  </div>;
}
