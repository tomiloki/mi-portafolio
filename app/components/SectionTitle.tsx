import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  children: React.ReactNode;
};

export function SectionTitle({ icon: Icon, children }: Props) {
  return (
    <h2 className="section-title">
      <Icon aria-hidden="true" strokeWidth={1.75} />
      {children}
    </h2>
  );
}
