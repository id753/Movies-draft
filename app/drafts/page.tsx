import { getDrafts } from "@/lib/clientApi";
import React from "react";
import DraftList from "@/components/DraftList/DraftList";

const Drafts = async () => {
  const response = await getDrafts();
  return (
    <>
      <h1>Drafts</h1>
      {response.notes.length > 0 && <DraftList drafts={response.notes} />}
    </>
  );
};

export default Drafts;
