export type BreadcrumbItem = {
  href: string;
  text: string;
};

export type Breadcrumb = {
  title: string;
  items: BreadcrumbItem[];
};

export type LayoutContextType = {
  setBreadcrumb: (breadcrumb: Breadcrumb) => void;
};