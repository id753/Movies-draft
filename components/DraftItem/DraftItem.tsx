import { Draft } from "@/lib/api";
import Link from "next/link";

type DraftItemProps = {
  item: Draft;
};

const DraftItem = (props: DraftItemProps) => {
  return (
    <li>
      <Link href={`/drafts/${props.item.id}`}>{props.item.title}</Link>
    </li>
  );
};

export default DraftItem;
