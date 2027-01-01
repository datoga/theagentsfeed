# UX improvements, 100, minimalist, iteration loop

The old page was overloaded: hero + stats + legend + sponsor + 13 long cards + 6 purpose cards + 4 steps + 3 subscribe cards + sponsor + contribute. That is why it looked horrible on mobile. The new page is one clean list, like Stratechery, Dense Discovery, and Hacker News.

## Done in this redesign, 2027-01-01 08:58
1. One column, max-width 720px, not 960px
2. Hero compact, headline, one lede, three buttons only
3. Hero image full width, height auto, no object-fit crop
4. No stats grid
5. No legend paragraphs
6. No category counts paragraph
7. Latest as a clean chronological list, not a 2-column card grid
8. Each item: date, category pill, title, one-line What, Do in small text, source
9. No featured dark card
10. No New badge clutter
11. No permalink # in the meta line
12. Purpose in one short section, two paragraphs, not 6 cards
13. How it works steps removed from the human page, kept in README
14. Subscribe as one link in About, not 3 cards
15. Sponsor moved to the bottom, after the content
16. CSS rewritten once, no duplicate rules, no duplicate footer
17. Dark mode kept, same palette
18. Tabs kept, For humans / For agents
19. Footer attribution to datoga.es kept
20. Print styles kept

## Next 80, grouped, to iterate
- Typography: 21 larger line-height for body, 22 tighter headline tracking, 23 system font only, 24 no custom font download, 25 readable 19px titles, 26 muted secondary text, 27 bold only for titles and Do, 28 no uppercase everywhere, 29 date in a consistent format, 30 source links truncated visually
- Layout: 31 more white space between items, 32 one divider per item, 33 no shadows on cards, 34 no rounded pills everywhere, 35 sticky header only with logo and tabs, 36 hide nav on mobile, 37 hero image lazy, 38 footer with 4 links only, 39 back to top, 40 skip link
- Content: 41 shorter What, one sentence, 42 shorter Do, one action, 43 no repeated sponsor text, 44 no repeated purpose text, 45 latest item first, no featured, 46 history in the same list, 47 no pagination yet, 48 no search yet, 49 no filter yet, 50 no comments
- Trust: 51 confidence pill only, no legend, 52 source link always visible, 53 date always visible, 54 category always visible, 55 impact high only when it matters, 56 no New badge, 57 no clickbait titles, 58 no emojis in UI, 59 no tracking, 60 no cookies banner
- Agents: 61 /agents/ page kept separate, 62 /llms.txt kept plain, 63 /feed.json kept JSON, 64 /rss.xml kept RSS, 65 /agents.md kept instructions, 66 same content in all feeds, 67 no HTML in robot feeds, 68 no JavaScript, 69 no backend in v1, 70 static build
- Performance: 71 one CSS file, 72 no JS bundle, 73 images in WebP, 74 logo 65 KB, 75 hero 200 KB, 76 OG 230 KB, 77 no external fonts, 78 no external scripts, 79 build under 2 seconds, 80 deploy on push
- Accessibility: 81 alt text on hero and logo, 82 focus visible, 83 semantic h1/h2/h3, 84 link text descriptive, 85 colour contrast, 86 dark mode, 87 print styles, 88 skip link, 89 no auto-play, 90 no motion
- Brand: 91 navy #0B1E3A, 92 orange #FF6B35, 93 white robot, 94 same logo everywhere, 95 same hero everywhere, 96 same OG everywhere, 97 datoga.es attribution in footer, 98 GitHub link in footer, 99 no other colours, 100 no other fonts
