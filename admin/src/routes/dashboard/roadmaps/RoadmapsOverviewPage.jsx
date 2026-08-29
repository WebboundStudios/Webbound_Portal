import React, { useState } from 'react'
import {
  useRoadmapItems,
  useChangelogs,
  useCreateRoadmapItem,
  useUpdateRoadmapStage,
  useUpdateRoadmapItem,
  useDeleteRoadmapItem,
  useCreateChangelog,
  useUpdateChangelog,
  useDeleteChangelog,
} from '@/hooks/useRoadmap'
import { useOrganizations } from '@/hooks/useOrganizations'
import { RoadmapKpis } from '@/features/roadmaps/components/RoadmapKpis'
import { KanbanBoard } from '@/features/roadmaps/components/KanbanBoard'
import { RoadmapItemModal } from '@/features/roadmaps/components/RoadmapItemModal'
import { ChangelogsList } from '@/features/roadmaps/components/ChangelogsList'
import { ChangelogEditorModal } from '@/features/roadmaps/components/ChangelogEditorModal'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Kanban, FileText, Plus } from 'lucide-react'

export function RoadmapsOverviewPage() {
  const [activeTab, setActiveTab] = useState('kanban') // 'kanban' | 'changelog'

  // Roadmap Item Modals
  const [isItemModalOpen, setIsItemModalOpen] = useState(false)
  const [selectedItemForEdit, setSelectedItemForEdit] = useState(null)

  // Changelog Modals
  const [isChangelogModalOpen, setIsChangelogModalOpen] = useState(false)
  const [selectedChangelogForEdit, setSelectedChangelogForEdit] = useState(null)

  const { data: roadmapItems = [], isLoading: isRoadmapLoading } = useRoadmapItems()
  const { data: changelogs = [], isLoading: isChangelogsLoading } = useChangelogs()
  const { data: orgs = [] } = useOrganizations()

  // Roadmap mutations
  const createItemMutation = useCreateRoadmapItem()
  const updateStageMutation = useUpdateRoadmapStage()
  const updateItemMutation = useUpdateRoadmapItem()
  const deleteItemMutation = useDeleteRoadmapItem()

  // Changelog mutations
  const createChangelogMutation = useCreateChangelog()
  const updateChangelogMutation = useUpdateChangelog()
  const deleteChangelogMutation = useDeleteChangelog()

  const handleOpenCreateItem = () => {
    setSelectedItemForEdit(null)
    setIsItemModalOpen(true)
  }

  const handleOpenEditItem = (item) => {
    setSelectedItemForEdit(item)
    setIsItemModalOpen(true)
  }

  const handleSaveItem = async (data) => {
    if (selectedItemForEdit) {
      await updateItemMutation.mutateAsync({ id: selectedItemForEdit.id, data })
    } else {
      await createItemMutation.mutateAsync(data)
    }
  }

  const handleStageChange = async (id, newStage) => {
    await updateStageMutation.mutateAsync({ id, stage: newStage })
  }

  const handleDeleteItem = async (id) => {
    await deleteItemMutation.mutateAsync(id)
  }

  const handleOpenCreateChangelog = () => {
    setSelectedChangelogForEdit(null)
    setIsChangelogModalOpen(true)
  }

  const handleOpenEditChangelog = (log) => {
    setSelectedChangelogForEdit(log)
    setIsChangelogModalOpen(true)
  }

  const handleSaveChangelog = async (data) => {
    if (selectedChangelogForEdit) {
      await updateChangelogMutation.mutateAsync({
        id: selectedChangelogForEdit.id,
        data,
      })
    } else {
      await createChangelogMutation.mutateAsync(data)
    }
  }

  const handleDeleteChangelog = async (id) => {
    await deleteChangelogMutation.mutateAsync(id)
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
          <div>
            <h1 className="text-xl font-bold text-text-primary tracking-tight">
              Roadmaps & Public Changelogs
            </h1>
            <p className="text-xs text-text-secondary mt-0.5">
              Plan multi-tenant platform features on interactive Kanban boards and publish Markdown release notes.
            </p>
          </div>

          {/* Shadcn Tabs List */}
          <TabsList className="h-9 p-1 bg-surface-overlay border border-border">
            <TabsTrigger value="kanban" className="gap-1.5 text-xs font-semibold cursor-pointer">
              <Kanban className="w-3.5 h-3.5" />
              <span>Interactive Kanban</span>
            </TabsTrigger>

            <TabsTrigger value="changelog" className="gap-1.5 text-xs font-semibold cursor-pointer">
              <FileText className="w-3.5 h-3.5" />
              <span>Product Changelogs</span>
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-accent-subtle text-accent border border-accent/20">
                {changelogs.length}
              </span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* KPI Cards */}
        <RoadmapKpis items={roadmapItems} changelogs={changelogs} />

        {/* Tab 1: Kanban Board */}
        <TabsContent value="kanban" className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={handleOpenCreateItem}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add Roadmap Feature
            </Button>
          </div>

          <KanbanBoard
            items={roadmapItems}
            onStageChange={handleStageChange}
            onEditItem={handleOpenEditItem}
            onDeleteItem={handleDeleteItem}
            onOpenCreate={handleOpenCreateItem}
          />
        </TabsContent>

        {/* Tab 2: Product Changelogs */}
        <TabsContent value="changelog">
          <ChangelogsList
            changelogs={changelogs}
            onEditChangelog={handleOpenEditChangelog}
            onDeleteChangelog={handleDeleteChangelog}
            onOpenCreate={handleOpenCreateChangelog}
            isLoading={isChangelogsLoading}
          />
        </TabsContent>
      </Tabs>

      {/* Roadmap Item Modal */}
      <RoadmapItemModal
        item={selectedItemForEdit}
        organizations={orgs}
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        onSave={handleSaveItem}
        isSaving={createItemMutation.isPending || updateItemMutation.isPending}
      />

      {/* Changelog Editor Modal */}
      <ChangelogEditorModal
        changelog={selectedChangelogForEdit}
        isOpen={isChangelogModalOpen}
        onClose={() => setIsChangelogModalOpen(false)}
        onSave={handleSaveChangelog}
        isSaving={
          createChangelogMutation.isPending || updateChangelogMutation.isPending
        }
      />
    </div>
  )
}
