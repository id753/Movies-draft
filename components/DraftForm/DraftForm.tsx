"use client";

import { Category, createDraft, NewDraftData } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

type DraftFormProps = {
  categories: Category[];
};

const DraftForm = ({ categories }: DraftFormProps) => {
  const { mutate } = useMutation({
    mutationFn: createDraft,
    onSuccess: () => {
      router.push("/drafts/filter/all");
    },
  });

  const router = useRouter();
  const handleCancel = () => router.push("/drafts/filter/all");

  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as NewDraftData;
    mutate(values);
  };
  return (
    <form action={handleSubmit}>
      <label>
        Draft Title
        <input type="text" name="title" />
      </label>
      <label>
        Content
        <textarea name="content"></textarea>
      </label>
      <label>
        My Tags
        <input type="text" name="tags" />
      </label>
      <label>
        Category
        <select name="categoryId">
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Create</button>
      <button type="button" onClick={handleCancel}>
        Cancel
      </button>
    </form>
  );
};

export default DraftForm;
