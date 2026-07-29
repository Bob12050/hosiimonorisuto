import { ButtonLink } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d4c6b4] bg-[#fffdf9] px-5 py-12 text-center">
      <div
        className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-[#f1e9dd] text-xl"
        aria-hidden="true"
      >
        ♡
      </div>
      <h2 className="text-lg font-bold text-[#403830]">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#746a5f]">
        {description}
      </p>
      {actionHref && actionLabel ? (
        <ButtonLink href={actionHref} className="mt-6">
          {actionLabel}
        </ButtonLink>
      ) : null}
    </div>
  );
}
