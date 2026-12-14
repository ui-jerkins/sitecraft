# Image Selection — choosing and placing supplied photos

## 1. Find the real images

- **Source:** see PROJECT.md → Images (Figma frame, uploaded files, image links, shared folder, or none).
- **Files:** look in `inputs/photos/`.
- **Website link** (a page to collect images from: an Unsplash or Pexels collection or photo pages, the client's current site, a portfolio page). See the full steps below.
- **Shared folders** (Drive, Dropbox): need that app connected; otherwise ask for uploads.
- Figma: when the user links a frame of images, list every image-filled layer. **A layer can stack several image fills; the visible image is the topmost visible IMAGE fill** (the last one in the fills array), not the first. Read the topmost fill's `imageHash`, and screenshot each layer to see it. In the first trial, reading the first fill put the wrong photo in a section. Identify each photo by its own node screenshot, never by where it sits on the canvas.
- **Local copies for HTML work** (style tiles, prototypes): the workspace usually can't download from figma.com. Call `get_screenshot` on each image node with `enableBase64Response: true`; the tool saves a local PNG whose path is shown under the image. Copy it into `inputs/photos/` named `[node-id]_[subject].png`.
- **Stand-in photos:** if the user says the photos are temporary, record it in PROJECT.md. Build every slot as a fixed-ratio frame named `photo/<slot>` with a fallback fill, so swapping is one fill change, and list which stand-ins to replace first in the shot list.

### Website link: steps

1. **Read the page** with the web-fetch tool and list its images: image URL, alt text or title, photographer where shown, and the photo-page URL. Collection and search pages often load images with scripts and may list few or none. If so, ask the user for the individual photo-page links (one per photo) instead of guessing.
2. **Test the download right away** from the workspace shell: download one image into `inputs/photos/`. Use the site's own download size, about 2000px on the long side, not the full original.
   - **Works:** download the rest, named `[site]_[photo-id]_[subject].jpg`. View each one before using it.
   - **Blocked** (the proxy refuses the host, e.g. HTTP 403 "this session's network settings don't allow this host"): stop. Don't retry through another host, a mirror, a cache or a different command. Tell the user which exact hosts are blocked; for Unsplash and Pexels the images come from `images.unsplash.com` and `images.pexels.com`, not the site's main address. Then offer:
     - **(a) Allow the hosts:** on a paid individual plan the user can add them under Settings > Capabilities on claude.ai in a web browser; on Team or Enterprise plans an admin does it under Organization settings > Capabilities; the Free plan can't. Then run the test again.
     - **(b) Use Figma:** paste the images into a Figma frame and send the link. Unsplash and Pexels both have Figma plugins that do this in a few clicks.
     - **(c) Upload the files here.**
3. **Record sources:** write `inputs/photos/photo-sources.md`, a table of file · photo-page URL · photographer/owner · licence · notes. Stock sites: record the site's licence (Unsplash License, Pexels License). Attribution isn't required, but credit the photographer where the client is happy to. Client's own site: "client-owned" or "rights not confirmed: stand-in only". Other sites: use the images only if the user confirms the rights; otherwise treat them as mood reference, not as page images.
4. **Only take what was asked for:** the pages the user linked, and only the images needed (the shot list, or the ones they named). Don't crawl the rest of the site.
5. **Code builds** (Phase 8): use the downloaded files from the project, not hotlinks, because hosts can block hotlinking and links can change.

## 2. Judge each photo against the brief (and the shot list)

If `design-system/photo-shot-list.md` exists, match each photo to a slot in it, and report slots that are still empty.

For each photo, note:
- **Subject fit:** does it show what the section promises? (For a care service: is a caregiver present? Is it clearly a private home, not an institution?)
- **Emotional tone:** does it support the message, or read as distress, loneliness or a clinical setting?
- **Direction fit:** light, color grade and setting versus the photography rules in design-rules.md.
- **Composition:** where are the faces? Is there calm space for text? Landscape or portrait?

Reject photos that contradict the message even if they look good, and say why.

## 3. Match photos to slots

- **Hero:** strongest relationship moment, setting visible, with space for text on the side where the copy sits. If the faces fall behind the headline, re-crop (move the focus) before considering another photo.
- **People/team section:** the photo that best shows *who* comes (name badge, everyday clothes).
- **Editorial/approach section:** the photo that literally illustrates the copy (in the first trial, tea at a kitchen table for a line about how dad takes his tea).
- **How it works:** an action or movement moment.
- Don't reuse one photo in two places on the same page.

## 4. Place and verify

- Keep the fallback color under the image so text stays legible if an image fails.
- Crop deliberately: compute the visible window for the slot's aspect ratio and set the focus so faces sit away from text and steps cards.
- If text sits over a bright photo, strengthen the scrim (bottom fade plus a fade on the text side) and screenshot to confirm legibility.
- Report which photos were used where, which weren't and why, and remind the user to confirm licences for stock images.
