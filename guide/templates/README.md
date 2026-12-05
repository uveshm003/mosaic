# Templates

One template per kind of content. Each is a Markdown file with front matter: the fields at the
top, the write-up below. They match the admin's fields one to one, so whatever you write can be
entered in the admin (or handed to me to enter) without rewording.

| Template | For | Shows on |
|---|---|---|
| [case-study.md](case-study.md) | A project: work, freelance, personal or open source | Flutter, Product, Freelance, Full-stack (and the hub terminal) |
| [teardown.md](teardown.md) | Taking apart another company’s product | Product |
| [improvement-proposal.md](improvement-proposal.md) | A change you’d make to an existing product | Product |
| [article.md](article.md) | A personal-site article | Flutter’s Writing list |
| [brand-post.md](brand-post.md) | Essay, brand analysis, campaign concept, book notes, research note or video | Brand & Marketing |
| [testimonial.md](testimonial.md) | A quote from someone you worked with | Freelance |
| [freelance-profile.md](freelance-profile.md) | Who it’s for, process, principles, FAQ | Freelance |

## How to add something

1. **Copy** the template into `guide/content/projects/` (case studies) or `guide/content/posts/`
   (everything else), named after its slug: `guide/content/projects/my-app.md`. Testimonials
   and the freelance words have one file each: `guide/content/testimonials.md` and
   `guide/content/freelance.md`.
2. **Fill it in.** Delete the lines you don’t need. Set `dummy: false`, which marks the words as
   yours.
3. **Preview it:** `bash guide/preview/preview.sh`, then open http://localhost:4317. The new
   content shows on every page it belongs to, and `guide/content-reference.md` lists it as
   **[NOT IN ADMIN YET]**.
4. **Publish it.** Enter it in the admin (`pnpm cms:prod`, http://localhost:3001/admin) using
   the field names in the template’s comments, or ask me to. Then delete the file from
   `guide/content/` and run the preview again: the reference shows it without a mark, as real
   content.

## Replacing dummy content

Every file in `guide/content/` with `dummy: true` is a placeholder. A file whose `slug` matches
a real project or post only overrides the fields it lists; the rest comes from the admin. To
make one yours, rewrite it, set `dummy: false`, and follow step 4.

## Writing rules (from the spec)

- Plain and professional. No hooky phrases, no filler, light humour at most.
- Lead with Flutter, native Android and owning features end to end. Hardware stays, but never as
  the headline.
- Say "AI-assisted", never the name of a specific AI tool.
- Metrics only if you can stand behind them. The admin says: "Only metrics Uvesh has supplied
  and approved."
- Teardowns and proposals name the company in `subject`, which adds "Independent analysis. Not
  affiliated with …". Campaign concepts carry "Concept, not commissioned work."
- Client and employer work: confirm the credit wording and what may be shown before it goes live.

## Markdown that works in write-ups

`## Heading`, `### Smaller heading`, paragraphs, `- bullet` lists, `1. numbered` lists,
`**bold**`, `*italic*`, `` `code` `` and `[links](https://…)`. Tables and images are not
supported in write-ups yet. Keep `<!-- comments -->` on one line; the preview skips them.
