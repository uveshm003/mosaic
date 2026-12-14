import { Frame, Hatch } from '../components/Frame'
import { ActionLink } from '../components/Section'

export function NotFoundView() {
  return (
    <Frame>
      <div className="px-6 py-16">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page isn’t here.</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          It may have moved when the site was rebuilt. Everything is one click from the home page.
        </p>
        <div className="mt-6">
          <ActionLink href="/">Go home</ActionLink>
        </div>
      </div>
      <Hatch />
    </Frame>
  )
}
