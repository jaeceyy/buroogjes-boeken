import type { ChangeEventHandler, ReactNode } from "react";
import TextInput from "./default_input";
import Button from "./button";
import Boeken_Sticker from "../assets/Alle_boeken_sticker.svg";

type CollectionPageProps = {
  collection: string;
  title: ReactNode;
  searchPlaceholder: string;
  actionLabel: string;
  onSearchChange?: ChangeEventHandler<HTMLInputElement>;
  onAction?: () => void;
};

export default function CollectionPage({
  collection,
  title,
  searchPlaceholder,
  actionLabel,
  onSearchChange,
  onAction,
}: CollectionPageProps) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs font-medium leading-[1.2] tracking-[0.96px] uppercase text-ink-soft">
          {collection}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <h1 className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-ink sm:text-6xl lg:text-[72px]">
            {title}
          </h1>

          <img
            src={Boeken_Sticker}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 shrink-0 object-contain sm:h-12 sm:w-12"
          />
        </div>
      </header>

      <div className="flex w-full min-w-0 items-center gap-3 lg:w-auto">
        <div className="min-w-0 flex-1 lg:w-[270px] lg:flex-none">
          <TextInput
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            onChange={onSearchChange}
            className="h-[52px]"
          />
        </div>

        <Button type="button" shadow="hard" onClick={onAction} className="shrink-0">
          + {actionLabel}
        </Button>
      </div>
    </div>
  );
}