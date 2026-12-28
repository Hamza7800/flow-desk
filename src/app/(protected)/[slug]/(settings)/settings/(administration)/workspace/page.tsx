import DeleteWorkspaceCard from "@/app/(protected)/[slug]/(settings)/settings/_components/delete-workspace-card";
import Form from "./_components/form";
import { Card } from "@heroui/react";

const Page = () => {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <main className="scrollbar-thin mx-auto min-h-0 w-full max-w-lg flex-1 overflow-y-auto pb-20">
        <div className="px-4 py-4">
          <p className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
            Administration
          </p>
          <h1 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
            Workspace Settings
          </h1>
        </div>

        <div className="space-y-4 px-2">
          <Card className="rounded-[10px] border border-[#222222] bg-[#111111] p-4">
            <Card.Content className="p-0">
              <Form />
            </Card.Content>
          </Card>
          <Card className="rounded-[10px] border border-[#222222] bg-[#111111] p-2">
            <Card.Content className="p-0">
              <DeleteWorkspaceCard />
            </Card.Content>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Page;
