"use client";

import {
  Category,
  NewDraftData,
  editDraft,
  getSingleDraft,
} from "@/lib/clientApi";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";

type DraftFormProps = {
  categories: Category[];
};

const EditDraftForm = ({ categories }: DraftFormProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();

  const { data: draft, isLoading } = useQuery({
    queryKey: ["draft", id],
    queryFn: () => getSingleDraft(id),
  });

  const [form, setForm] = useState<NewDraftData>({
    title: "",
    content: "",
    tags: "",
    categoryId: "",
  });

  useEffect(() => {
    if (draft) {
      setForm({
        title: draft.title ?? "",
        content: draft.content ?? "",
        tags: draft.tags ?? "",
        categoryId: draft.categoryId ?? "",
      });
    }
  }, [draft]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const mutation = useMutation({
    mutationFn: (data: NewDraftData) => editDraft(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["draft", id] });
      router.push(`/drafts/${id}`);
    },
  });

  const handleCancel = () => router.push(`/drafts/${id}`);

  if (isLoading) return <p>Loading...</p>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate(form);
      }}
    >
      <label>
        Draft Title
        <input name="title" value={form.title ?? ""} onChange={handleChange} />
      </label>
      <label>
        Content
        <textarea
          name="content"
          value={form.content ?? ""}
          onChange={handleChange}
        />
      </label>
      <label>
        My Tags
        <input name="tags" value={form.tags ?? ""} onChange={handleChange} />
      </label>
      <label>
        Category
        {categories && categories.length > 0 ? (
          <select
            name="categoryId"
            value={form.categoryId ?? ""}
            onChange={handleChange}
          >
            <option value="">Select category</option>

            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        ) : (
          <p>Loading categories...</p>
        )}
      </label>
      <button type="button" onClick={handleCancel}>
        Cancel
      </button>
      <button type="submit">Save</button>
    </form>
  );
};

export default EditDraftForm;
