import { Draft } from "@/lib/clientApi";
import DraftItem from "../DraftItem/DraftItem";

type DraftListProps = {
  drafts: Draft[];
};

const DraftList = (props: DraftListProps) => {
  return (
    <ul>
      {props.drafts.map((item) => (
        <DraftItem key={item.id} item={item} />
      ))}
    </ul>
  );
};

export default DraftList;
