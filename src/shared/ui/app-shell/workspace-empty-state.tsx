import { getTranslations } from "next-intl/server";
import { PageTitle, Text } from "@/shared/ui/text";
import { destinations, type Destination } from "./destinations";

export async function getWorkspaceMetadata(destination: Destination) {
  const t = await getTranslations("Workspace");
  return { title: `${t(`destinations.${destination}.title`)} | BusMora` };
}

export async function WorkspaceEmptyState({ destination }: { destination: Destination }) {
  const t = await getTranslations("Workspace");
  const { Icon } = destinations[destination];

  return (
    <div className="mx-auto w-full max-w-5xl">
      <PageTitle>
        {t(`destinations.${destination}.title`)}
      </PageTitle>
      <div className="mt-6 flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
        <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <Text className="max-w-prose text-muted-foreground">
          {t(`destinations.${destination}.empty`)}
        </Text>
      </div>
    </div>
  );
}
