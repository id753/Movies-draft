"use client";

import { Category, createDraft, NewDraftData } from "@/lib/clientApi";
import { useDraftStore } from "@/lib/stores/DraftStore";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

type DraftFormProps = {
  categories: Category[];
};

const DraftForm = ({ categories }: DraftFormProps) => {
  const router = useRouter();

  const { draft, setDraft, clearDraft } = useDraftStore();

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };
  const { mutate } = useMutation({
    mutationFn: createDraft,
    onSuccess: () => {
      clearDraft();
      router.push("/drafts/filter/all");
    },
  });
  const handleCancel = () => router.push("/drafts/filter/all");

  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as NewDraftData;
    mutate(values);
  };
  return (
    <form action={handleSubmit}>
      <label>
        Draft Title
        <input
          type="text"
          name="title"
          defaultValue={draft.title}
          onChange={handleChange}
        />
      </label>
      <label>
        Content
        <textarea
          name="content"
          defaultValue={draft.content}
          onChange={handleChange}
        ></textarea>
      </label>
      <label>
        My Tags
        <input
          type="text"
          name="tags"
          defaultValue={draft.tags}
          onChange={handleChange}
        />
      </label>
      <label>
        Category
        <select
          name="categoryId"
          defaultValue={draft.categoryId}
          onChange={handleChange}
        >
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
