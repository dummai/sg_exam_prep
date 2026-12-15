# ติวสอบ ป.1 – SG Exam Prep

A practice app for a Grade 1 (ป.1) student at Saint Gabriel's College, built for iPad Safari and Apple Pencil.
Open it online once and check for **พร้อมใช้งานออฟไลน์** on the parent page before going offline.

**Open it:** <https://dummai.github.io/sg_exam_prep/>. On the iPad, tap Share → *Add to Home Screen* to get a full-screen app icon.

## How a round works
- Each subject has a question bank. Most of the questions are generated, so the numbers and pictures change every time.
- A round picks about 15–20 minutes of questions (at most 20), spread across the subject's topics. Topics the child got wrong before come first.
- The app prefers questions the child has yet to answer. When the pool runs low, older questions can appear again.
- Question types:
  - tap-to-choose, true/false and matching, all checked automatically
  - an on-screen number pad
  - a handwriting pad with Apple Pencil and finger modes, Undo and Clear. The child writes, sees the model answer, then marks it ✓ or ✗.
  - reading aloud, marked by the child or a parent
- Tap ▶ to start a listening question. Playback uses a compatible voice on the device. If you can't hear the audio after retrying, reveal the script for a parent to read aloud or skip the question without losing points.
- Progress, stars and mistakes are stored only on the device (localStorage). Nothing is sent anywhere.
- The fonts (Andika and Mitr, SIL Open Font License, see `fonts/OFL-*.txt`) are bundled, so the app makes no third-party requests.
- The *สำหรับผู้ปกครอง* page lists the topics that were most often wrong, the recent rounds, and the recent mistakes.
- The parent page also shows the cached app version and offers English and Thai voice tests. Use airplane mode to check which voices work on your iPad. If a voice is missing, check the iPad's accessibility speech settings for voices in that language.
- When an update is ready, open it from the update notice between rounds. A Home Screen installation can also pick it up after all app windows close.

## Subjects (midterm 2/2569)
| Exam day | Subject | Bank file |
|---|---|---|
| Mon 14 Dec | Math IEP | `banks/math_iep.js` |
| Mon 14 Dec | Essential English IEP (incl. reading aloud) | `banks/english_ess.js` |
| Mon 14 Dec | Reading Aloud (stories & factual Q&A) | `banks/reading_aloud.js` |
| Mon 14 Dec | ภาษาจีน | `banks/chinese.js` |
| Mon 14 Dec | ประวัติศาสตร์ | `banks/history.js` |
| Thu 17 Dec | คณิตศาสตร์ | `banks/math_th.js` |
| Thu 17 Dec | ภาษาไทย | `banks/thai.js` |
| Thu 17 Dec | สังคมศึกษา | `banks/social_th.js` |
| Thu 17 Dec | Science IEP | `banks/science_iep.js` |
| Mon 21 Dec | Interactive English IEP | `banks/english_int.js` |
| Mon 21 Dec | วิทยาศาสตร์ | `banks/science_th.js` |
| Mon 21 Dec | Social Studies IEP | `banks/social_iep.js` |
| Mon 21 Dec | สุขศึกษา | `banks/health.js` |

The question styles follow the school's teaching plan and the class review worksheets.

## Adding a subject
Create `banks/<id>.js` that calls `SG.register({ id, name, icon, color, exam: 'YYYY-MM-DD', lang, pool() })`, where `pool()` returns an array of question objects. Then:
1. Add a `<script>` tag for it in `index.html`.
2. Add the file to `FILES` in `sw.js`. Bump `VERSION` and the `sg-version` meta tag in `index.html` together for each release.
3. Run the checks below.

## Checks
```
node tools/check_banks.js                        # validates question data and listening scripts
node tools/check_offline.js                      # checks release version and offline asset list
python3 -m http.server 8765 --bind 127.0.0.1 &
node tools/ui_test.mjs http://127.0.0.1:8765/ shots/   # plays a round of each subject in headless Chrome
```

On the iPad, open the Home Screen app, test English and Thai speech, then turn on airplane mode and reopen it. Try a listening question and its fallback. Test a handwritten answer with the Pencil and a resting palm, rotate before submitting, and check that Undo removes the last stroke.
