import Link from "next/link";
import { breadcrumbListSchema, type BreadcrumbItem } from "@/lib/schema";
import { PawMark } from "@/components/paw-mark";
import { StructuredData } from "@/components/structured-data";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        {items.map((item, index) => {
          const current = index === items.length - 1;

          return (
            <span className="breadcrumb-part" key={`${item.name}-${index}`}>
              {index > 0 && (
                <span aria-hidden="true" className="breadcrumb-separator">
                  <PawMark />
                </span>
              )}
              {current || !item.url ? (
                <span
                  aria-current={current ? "page" : undefined}
                  className={current ? "breadcrumb-current" : undefined}
                >
                  {item.name}
                </span>
              ) : (
                <Link className="breadcrumb-link" href={item.url}>
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
      <StructuredData data={breadcrumbListSchema(items)} />
    </>
  );
}
