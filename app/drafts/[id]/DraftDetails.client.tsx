"use client";

import { getSingleDraft, deleteDraft } from "@/lib/clientApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import React from "react";

const DraftDetailsClient = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { id } = useParams<{ id: string }>();

  const {
    data: draft,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["draft", id],
    queryFn: () => getSingleDraft(id),
    refetchOnMount: false,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteDraft(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["drafts"] });
      router.push("/drafts/filter/all");
    },
  });

  const handleDelete = () => {
    const isSure = confirm("Delete this draft?");
    if (isSure) {
      deleteMutation.mutate();
    }
  };

  const handleBack = () => {
    // const isSure = confirm("Are you sure?");
    // if (isSure) {
    router.push(`/drafts/filter/all`);
    // }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error || !draft) return <p>Error...</p>;

  const formattedDate = draft.updatedAt
    ? `Updated at: ${draft.updatedAt}`
    : `Created at: ${draft.createdAt}`;

  return (
    <div>
      <button onClick={handleBack}>Back</button>

      <h2>{draft.title}</h2>
      <p>{draft.content}</p>
      <p>{formattedDate}</p>
      <button onClick={() => router.push(`/drafts/${id}/edit`)}>Edit</button>
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default DraftDetailsClient;
