interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="w-full flex justify-center px-4 md:px-6 lg:px-8 py-4 md:py-6">
      <nav
        className="bg-gray-50 w-[50%] rounded-lg shadow-sm px-4 md:px-6 py-3 md:py-4 flex items-center gap-2 md:gap-3"
        aria-label="Breadcrumb"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isClickable = !isLast && item.href;

          return (
            <div key={index} className="flex items-center gap-2 md:gap-3">
              {isClickable ? (
                <a
                  href={item.href}
                  className="text-sm md:text-base font-medium text-gray-800 hover:text-gray-900 transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={`text-sm md:text-base font-medium ${
                    isLast ? 'text-gray-500' : 'text-gray-800'
                  }`}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="text-gray-500 text-sm md:text-base" aria-hidden="true">
                  &gt;
                </span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

