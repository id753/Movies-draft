// app/drafts/page.tsx

import { getDrafts, DraftListResponse } from "@/lib/clientApi";

import DraftList from "@/components/DraftList/DraftList";

type DraftsProps = {
  searchParams: Promise<{
    search?: string;

    categoryId?: string;
  }>;
};

const Drafts = async ({ searchParams }: DraftsProps) => {
  const resolvedParams = await searchParams;

  const search = resolvedParams.search;

  const categoryId = resolvedParams.categoryId;

  const response: DraftListResponse = await getDrafts(search, categoryId);

  return (
    <>
      <h1>Drafts</h1>

      <DraftList
        drafts={response.notes || []}
        selectedCategoryId={categoryId || ""}
      />

      {response.notes.length === 0 && <p>No drafts found</p>}
    </>
  );
};

export default Drafts;
