"use client";

import { getSingleDraft } from "@/lib/clientApi";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";

import React from "react";

const DraftDetailsClient = () => {
  const router = useRouter();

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

  if (isLoading) return <p>Loading...</p>;
  if (error || !draft) return <p>Error...</p>;
  const formattedDate = draft.updatedAt
    ? `Updated at: ${draft.updatedAt}`
    : `Created at: ${draft.createdAt}`;

  const handleBack = () => {
    const isSure = confirm("Are you sure?");
    if (isSure) {
      router.back();
    }
  };

  return (
    <div>
      <button onClick={handleBack}>Back</button>
      <h2>{draft.title}</h2>
      <p>{draft.content}</p>
      <p>{formattedDate}</p>
      <button type="submit">Delete</button>
    </div>
  );
};

export default DraftDetailsClient;
