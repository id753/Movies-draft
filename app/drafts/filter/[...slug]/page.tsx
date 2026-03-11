import DraftList from "@/components/DraftList/DraftList";
import { getDrafts } from "@/lib/clientApi";

type DraftByCategoryProps = {
  params: Promise<{ slug: string[] }>;
};

const DraftByCategory = async ({ params }: DraftByCategoryProps) => {
  const { slug } = await params;
  const category = slug[0] === "all" ? undefined : slug[0];
  const response = await getDrafts(category);
  return (
    <div>
      <h1>Draft list</h1>
      {response?.notes?.length > 0 && (
        <DraftList
          drafts={response.notes}
          selectedCategoryId={response.selectedCategoryId}
        />
      )}
    </div>
  );
};

export default DraftByCategory;
