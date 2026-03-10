"use client";

import AvatarPicker from "@/components/AvatarPicker/AvatarPicker";
import React, { useEffect, useState } from "react";
import { getMe, updateMe, uploadImage } from "@/lib/clientApi";
import { useRouter } from "next/navigation";

const EditProfile = () => {
  const [userName, setUserName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const router = useRouter();

  useEffect(() => {
    getMe().then((user) => {
      setUserName(user.userName ?? "");
      setPhotoUrl(user.photoUrl ?? "");
    });
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
  };
  const handleSaveUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const newPhotoUrl = imageFile ? await uploadImage(imageFile) : "";
      await updateMe({ userName, photoUrl: newPhotoUrl });

      router.push("/profile");
    } catch (error) {
      console.error("Oops, some error:", error);
    }
  };

  return (
    <div>
      <h1>Edit profile</h1>
      <AvatarPicker profilePhotoUrl={photoUrl} onChangePhoto={setImageFile} />
      <form onSubmit={handleSaveUser}>
        <input type="text" value={userName} onChange={handleChange} />
        <br />
        <button type="submit">Save user</button>
      </form>
    </div>
  );
};

export default EditProfile;
