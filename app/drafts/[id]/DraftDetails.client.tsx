"use client";

import { getSingleDraft } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import React from "react";

const DraftDetailsClient = () => {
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

  return (
    <div>
      <h2>{draft.title}</h2>
      <p>{draft.content}</p>
      <p>{formattedDate}</p>
    </div>
  );
};

export default DraftDetailsClient;
