# Editing content

All content is in `web/src/content/`. You rarely need to touch a component to change what the site says.

| To change | Edit |
|---|---|
| Any text on the page | `en.ts` and `ar.ts` |
| Email, links, photo path, contact form key | `profile.ts` |
| Project technologies and links | `projects.ts` |
| Skills and where they were used | `skills.ts` |
| Education dates | `education.ts` |
| .NET learning progress | `roadmap.ts` |
| Case study | `case-studies/afifi-travel.en.ts` and `.ar.ts` |
| CV | `cv.ts` |

Every text needs both languages. `npx tsc` reports most missing keys, but project, education and learning texts are looked up by id, so check those in the browser too.

## Add a project

1. In `projects.ts`, add the id to `ProjectId` and an entry to `projects`. `github` and `live` can stay empty; their buttons appear once they have a link.
2. In `en.ts` and `ar.ts`, add the same id under `projects.items`.
3. In `skills.ts`, add the project to the `evidence` of each skill it used.

A project without a case study shows its `highlights`. A project with one gets the large layout, and shows its `contributions` and the case study's audiences.

## Update a skill

```ts
{
  name: 'Docker',
  familiarity: 'active', // or 'practical'
  evidence: {
    'afifi-travel': { en: 'What it did there.', ar: 'ما الذي قام به هناك.' },
  },
}
```

Leave out `evidence` if no listed project used the skill. The site then says it is not tied to a project yet.

## Update learning progress

In `roadmap.ts`, set a topic's status to `exploring` (shown as "Up next"), `learning` or `completed`. Counts update on their own, and a phase opens once any of its topics is started.

## Turn on the contact form

Without a key, the form opens the visitor's email app. To receive messages directly:

1. Create a free access key at https://web3forms.com.
2. Put it in `web3formsAccessKey` in `profile.ts`.
3. Send yourself a test message.

The key ends up in the public page. Web3Forms keys are meant to be used this way.

## Change the photo

Replace `web/public/images/ahmed-wageeh.jpg`. The page shows only head and shoulders, using position values set for the current photo in `components/sections/About.tsx`. Adjust them for a new one.

## Update the CV

Edit `cv.ts`, then run `npm run generate:cv` in `web/`. The CV is separate from the page text, so update both when something changes.
