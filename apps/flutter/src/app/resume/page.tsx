import { FactCells, Frame, Hatch, PageHead, ResumeDocument } from '@mosaic/web'
import {
  getSnapshot,
  hero,
  isEnabled,
  isoDate,
  me,
  resume,
  yearsOfExperience,
} from '@mosaic/web/content'
import { FileText } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PrintButton } from '../../components/PrintButton'
import { pageMetadata } from '../../lib/seo'
import { site } from '../../lib/site'

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: 'Resume',
    description: `${site.name}’s resume: ${site.role}.`,
    path: '/resume',
  })
}

export default function Resume() {
  if (!isEnabled('flutter')) notFound()
  const person = me()
  const model = resume('flutter')
  const years = yearsOfExperience('flutter')
  const open = hero('flutter').badges.find((b) => b.tone === 'live')
  const file = `${person.name.toLowerCase().replace(/\s+/g, '-')}-flutter-resume.pdf`
  const updated = isoDate(getSnapshot()?.generatedAt ?? null)

  const facts = [
    { label: 'Role', value: site.role },
    { label: 'Experience', value: years > 0 ? `${String(years)}+ years` : 'Early career' },
    { label: 'Location', value: person.location ?? 'Remote' },
    { label: 'Status', value: open?.label ?? 'Employed' },
  ]

  return (
    <Frame>
      <div data-print="hide">
        <PageHead
          icon={<FileText />}
          title={`${person.name} Resume`}
          caption={model.headline}
          action={<PrintButton file={file} />}
        />
        <FactCells facts={facts} />
        <div className="flex w-full items-center justify-between gap-4 border-b-2 border-dashed border-border px-4 py-3 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <FileText className="size-4" aria-hidden />
            {file}
          </span>
          {updated && <span className="text-xs text-muted-foreground">Updated {updated}</span>}
        </div>
      </div>
      <div
        id="resume"
        className="bg-muted/60 px-2 py-6 sm:px-6 sm:py-10 dark:bg-neutral-900/60 print:bg-transparent print:p-0"
      >
        <ResumeDocument model={model} />
      </div>
      <Hatch />
    </Frame>
  )
}
