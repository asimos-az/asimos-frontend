import Link from "next/link";
import { posts } from "@/lib/data";
import { Status, Table } from "./panel-ui";

type Post = (typeof posts)[number];

export function PostTable({ items }: { items: Post[] }) {
  return (
    <Table
      head={["Vakansiya", "Status", "Müraciət", "Baxış", "Əməliyyat"]}
      columns="392fr 150fr 148fr 158fr 234fr"
      rows={items.map((p) => ({
        key: p.title,
        cells: [
          <span key="t" className="font-semibold text-ink">{p.title}</span>,
          <Status key="s" value={p.status} />,
          p.applications,
          p.views,
          <Link key="a" href={p.status === "Bağlı" ? "/panel/vakansiyalar/yeni/onizleme" : "/panel/vakansiyalar/yeni"} className="font-semibold text-blue">{p.status === "Bağlı" ? "Bax" : "Redaktə"}</Link>,
        ],
      }))}
    />
  );
}
