"use client";

import { useRouter, useSearchParams } from "next/navigation";

type SearchFormProps = {
  categoryId?: string;
};

export default function SearchForm({ categoryId }: SearchFormProps) {
  const router = useRouter();

  const searchParams = useSearchParams();

  const handleSubmit = (formData: FormData) => {
    const search = (formData.get("topic") as string)?.trim();

    const params = new URLSearchParams(searchParams.toString());

    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }

    if (categoryId) {
      params.set("categoryId", categoryId);
    }

    router.push(`/drafts?${params.toString()}`);
  };

  return (
    <form action={handleSubmit}>
      <input
        name="topic"
        placeholder="Search drafts..."
        defaultValue={searchParams.get("search") || ""}
      />

      <button type="submit">Search</button>
    </form>
  );
}
