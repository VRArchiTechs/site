# Portfolio updates

Keep original WebP files in `public/images/work/<slug>/` or `public/images/visualisation/<slug>/`. Use `hero/hero.webp` for a dedicated cover and two-digit filenames under `gallery-01/`, `gallery-02/` and so on. Without a hero, the first gallery image becomes the cover.

1. List the paths in `src/content/renders.ts`, relative to `public/images/`. Record the cover dimensions there.
2. In `src/content/portfolio.ts`, add a project or study. Keep its folder slug stable because it sets the URL. Add captions in hero-first, then alphabetical order. Label renders, drawings and site photographs separately. The number of captions must match the image count.
3. Export a lightweight cover as `public/images/preview/<slug>.webp`. Keep the original image for the full gallery. The villa comparison uses the villa cover and `built.webp`, a preview of gallery-01/07.webp. Check the slider alignment after replacing either.
4. Add the project URL to `public/sitemap.xml`. If changing domains, update `src/lib/seo.ts`, the sitemap and robots.txt together.
5. Run the build to regenerate routes, then run the tests. Check the gallery, links and enquiry draft in the branch preview before release.

The contact section lets visitors open WhatsApp or their email app with an optional message. The website does not store messages. Project enquiries include an editable starting message. Update the phone number in the contact component and the email address in the portfolio content.
