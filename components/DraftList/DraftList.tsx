import { Draft } from "@/lib/clientApi";

import DraftItem from "../DraftItem/DraftItem";

import SearchForm from "../SearchForm/SearchForm";

type DraftListProps = {
  drafts: Draft[];

  selectedCategoryId: string;
};

const DraftList = ({ drafts, selectedCategoryId }: DraftListProps) => {
  return (
    <>
      <SearchForm categoryId={selectedCategoryId} />

      <ul>
        {drafts.map((item) => (
          <DraftItem key={item.id} item={item} />
        ))}
      </ul>
    </>
  );
};

export default DraftList;
