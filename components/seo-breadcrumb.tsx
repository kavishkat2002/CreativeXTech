import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SeoBreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
  className?: string;
}

/** Semantic HTML breadcrumb matching JSON-LD BreadcrumbList hierarchy. */
export function SeoBreadcrumb({
  items,
  tone = "light",
  className = "",
}: SeoBreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`seo-breadcrumb seo-breadcrumb--${tone} ${className}`.trim()}
    >
      <ol className="seo-breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="seo-breadcrumb-item">
              {index > 0 && (
                <span className="seo-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span className="seo-breadcrumb-current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="seo-breadcrumb-link">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
