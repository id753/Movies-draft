import { getCategories } from "@/lib/clientApi";

import Link from "next/link";

const DraftSidebar = async () => {
  const categories = await getCategories();

  console.log("Categories is:", categories);

  return (
    <div>
      <Link href="/drafts/action/create">Create Draft</Link>

      <ul>
        <li>
          <Link href={`/drafts/filter/all`}>All drafts</Link>
        </li>

        {categories.map((item) => (
          <li key={item.id}>
            <Link href={`/drafts?categoryId=${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>

      <p></p>
    </div>
  );
};

export default DraftSidebar;
