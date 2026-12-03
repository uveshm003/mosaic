import type { Skill } from '@mosaic/content/payload-types'

// Category filter in CSS only (radios + :has()), like the Flutter platform filter.
export function SkillBoard({ groups }: { groups: { category: string; skills: Skill[] }[] }) {
  const scope = 'skills-board'
  const slug = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const css = groups
    .map(
      ({ category }) =>
        `#${scope}:has(#${scope}-${slug(category)}:checked) [data-category]:not([data-category="${slug(category)}"]) { display: none; }`,
    )
    .join('\n')
  return (
    <div id={scope}>
      <style>{css}</style>
      <fieldset className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <legend className="sr-only">Filter skills by category</legend>
        {['All', ...groups.map((g) => g.category)].map((category) => (
          <label key={category} className="cursor-pointer">
            <input
              type="radio"
              name={`${scope}-category`}
              id={`${scope}-${category === 'All' ? 'all' : slug(category)}`}
              defaultChecked={category === 'All'}
              className="peer sr-only"
            />
            <span className="block border-b-2 border-transparent pb-1 text-muted transition peer-checked:border-accent peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-accent hover:text-fg">
              {category}
            </span>
          </label>
        ))}
      </fieldset>
      <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {groups.map(({ category, skills }) => (
          <li key={category} data-category={slug(category)} className="border-t border-line pt-4">
            <h3 className="text-xs tracking-wide text-muted uppercase">{category}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
              {skills.map((skill) => (
                <li key={skill.id} className="font-medium">
                  {skill.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
