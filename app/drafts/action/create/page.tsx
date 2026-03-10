import DraftForm from "@/components/DraftForm/DraftForm";
import { getCategories } from "@/lib/clientApi";

const createDraft = async () => {
  const categories = await getCategories();
  return (
    <div>
      <DraftForm categories={categories} />
    </div>
  );
};
export default createDraft;
