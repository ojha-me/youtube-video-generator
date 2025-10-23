import { Button } from "@/components/ui/button";
import { NewProjectModal } from "@/components/projects/NewProjectModal"; // 1. Import the modal

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        {/* 2. Wrap the Button with the Modal component */}
        <NewProjectModal>
          <Button>+ New Project</Button>
        </NewProjectModal>
      </div>

      <div className="border-2 border-dashed border-gray-200 rounded-lg p-12 text-center">
        <h2 className="text-xl font-semibold">No Projects Yet</h2>
        <p className="text-gray-500 mt-2">
          Click &quot;New Project&quot; to get started.
        </p>
      </div>
    </div>
  );
}