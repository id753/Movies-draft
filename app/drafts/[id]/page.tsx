import { getSingleDraft } from "@/lib/api";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React from "react";
import DraftDetailsClient from "./DraftDetails.client";

type DraftDetailsProps = {
  params: Promise<{ id: string }>;
};

const DraftDetails = async ({ params }: DraftDetailsProps) => {
  const { id } = await params;
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["draft", id],
    queryFn: () => getSingleDraft(id),
  });
  //   const draft = await getSingleDraft(id);

  //   const formattedDate = draft.updatedAt
  //     ? `Updated at: ${draft.updatedAt}`
  //     : `Created at: ${draft.createdAt}`;

  return (
    //   щоб використати ці дані в клієнтському компоненті,
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DraftDetailsClient />
    </HydrationBoundary>
  );

  //   return (
  //     <div>
  //       <h2>{draft.title}</h2>
  //       <p>{draft.content}</p>
  //       <button>Edit</button>
  //       <p>{formattedDate}</p>
  //     </div>
  //   );
};

export default DraftDetails;
