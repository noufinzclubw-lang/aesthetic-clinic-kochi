# Aesthetic clinic website

Next.js (App Router), TypeScript, Tailwind CSS, GSAP ScrollTrigger and Lenis.

## Set up

    npm install
    npm run dev                      # http://localhost:3000
    npm run build && npm start       # production

Needs Node 22.18 or later.

### Test on your phone

Connect the phone to the same Wi-Fi, run `npm run dev` (or `npm run build` and `npm start`), and open the "Network" address shown in the terminal, for example `http://192.168.1.3:3000`. If it does not load, allow Node.js through Windows Firewall on private networks.

The film plays on all screen sizes. With Data Saver on, it loads half the frames. With "Reduce motion" on (an accessibility setting), stills are shown instead.

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Use |
|---|---|
| `RESEND_API_KEY`, `ENQUIRY_FROM` | Sends enquiries through Resend. `ENQUIRY_FROM` must be on a verified domain |
| `WEB3FORMS_KEY` | Alternative to Resend. Web3Forms delivers to the address its key belongs to |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Analytics, loaded only after the visitor accepts |

Enquiries go to `clinic.email`. With no delivery key, the form shows a clear demo message and sends nothing. The rate limit (5 per 10 minutes) is held in memory per server; use a shared store such as Redis if you run several instances. It reads `x-forwarded-for`, so run the site behind a proxy that sets that header, as Vercel does.

## Rebrand in under 15 minutes

1. Edit `src/config/clinic.ts`: name, tagline, accent, address, hours, phone, WhatsApp, map, social links, `siteUrl`.
2. Logo: put the client's files in `public/brand/` and set `logo.useFile: true`. Otherwise run `npm run brand` to redraw the logo files and favicon with the new name.
3. Add `doctors`, `consultationFee` and `reviewer` when supplied. Doctor photographs go in `public/img/`.
4. Replace the photographs in `public/img/`, keeping the file names.
5. Run `npm run build`.
6. At launch, set `isDemo: false`. This removes `noindex`, the footer note and the sample labels.

Empty phone, WhatsApp, map and social values are hidden or shown as disabled. Address lines in [brackets] count as not supplied and stay out of the page and the schema.

If the clinic is not in Kochi, also change the slugs ending in `-kochi`, and the climate and journal copy.

Medical copy lives in `src/content/`. A clinician must check it before launch.

## Scroll film

The site plays image frames, not video. The current frames are placeholders made from stock photographs. To install the real film, replace the files below; no code changes are needed.

    public/film/desktop/0001.webp ... 0240.webp   1920x1080, 12 MB or less in total
    public/film/mobile/0001.webp  ... 0120.webp   720x1280, 3.5 MB or less in total
    public/film/large/0001.webp   ... 0240.webp   2560x1440, optional, fast connections only

Join the three 8-second clips (use the last frame of each clip as the first frame of the next). `list.txt` holds `file 'clip1.mp4'`, `file 'clip2.mp4'` and `file 'clip3.mp4'`, one per line:

    ffmpeg -f concat -safe 0 -i list.txt -c:v libx264 -crf 12 -pix_fmt yuv420p -an master-16x9.mp4
    ffmpeg -f concat -safe 0 -i list-mobile.txt -c:v libx264 -crf 12 -pix_fmt yuv420p -an master-9x16.mp4

Export the frames (24 seconds: 10 fps gives 240 frames, 5 fps gives 120):

    ffmpeg -i master-16x9.mp4 -vf "fps=10,scale=1920:1080:flags=lanczos" -frames:v 240 -c:v libwebp -quality 55 -compression_level 6 public/film/desktop/%04d.webp
    ffmpeg -i master-9x16.mp4 -vf "fps=5,scale=720:1280:flags=lanczos" -frames:v 120 -c:v libwebp -quality 55 -compression_level 6 public/film/mobile/%04d.webp
    ffmpeg -i master-16x9.mp4 -vf "fps=10,scale=2560:1440:flags=lanczos" -frames:v 240 -c:v libwebp -quality 50 -compression_level 6 public/film/large/%04d.webp

If a set is over budget, lower `-quality`. Then check `public/film/manifest.json`:

- `count`, `ext`, `width`, `height`: must match the files.
- `sets.large`: `null`, or `{"path":"/film/large/","ext":"webp","count":240,"width":2560,"height":1440}`.
- `focus`: the part of the picture kept in view when it is cropped (0 to 1).
- `sets.mobile.focus`: the same setting for phones, where the picture is upright.
- `stills`: the five moments used in the reduced-motion version (0 to 1).

Frames are cached for a week. If you replace them after launch, use a new folder name and update `path`.

## Photographs

Placeholders are from Unsplash under the Unsplash licence, by Edward Howell, Mohit Sharma, Mona Rivas, Tao Yuan, engin akyurt, El S, Naim Ahmed, Annie Spratt, Declan Sun, Haley Truong, Rosa Rafael, kimia kazemi, Sam Moghadam, Farhad Ibrahimzade, Hardik Monga, Nataliya Melnychuk and Akram Huseyn. The people shown are not patients and do not endorse any clinic. Replace them before launch.
