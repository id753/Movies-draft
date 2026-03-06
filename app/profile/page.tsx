import Link from "next/link";
import React from "react";

const Profile = () => {
  return (
    <div>
      Profile
      <Link href="/profile/edit">Edit profile</Link>
    </div>
  );
};

export default Profile;
