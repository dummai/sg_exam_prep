# ติวสอบ ป.1 – SG Exam Prep

A practice app for a Grade 1 (ป.1) student at Saint Gabriel's College, built for iPad Safari and Apple Pencil.
Plain HTML/CSS/JS with no build step. It works offline once opened (service worker).

**Open it:** <https://dummai.github.io/sg_exam_prep/>. On the iPad, tap Share → *Add to Home Screen* to get a full-screen app icon.

## How a round works
- Each subject has a question bank. Most of the questions are generated, so the numbers and pictures change every time.
- A round picks about 15–20 minutes of questions (at most 20), spread across the subject's topics. Topics the child got wrong before come first.
- Questions already seen are skipped until the bank runs out, so **"เล่นอีกรอบ" always gives new questions**.
- Question types:
  - tap-to-choose, true/false and matching, all checked automatically
  - an on-screen number pad
  - a handwriting pad for writing answers. The Pencil is preferred, and once a Pencil is used the palm is ignored. The child writes, sees the model answer, then marks it ✓ or ✗.
  - reading aloud, marked by the child or a parent
- 🔊 reads the question aloud (English, Thai or Mandarin voice).
- Progress, stars and mistakes are stored only on the device (localStorage). Nothing is sent anywhere.
- The fonts (Andika and Mitr, SIL Open Font License, see `fonts/OFL-*.txt`) are bundled, so the app makes no third-party requests.
- The *สำหรับผู้ปกครอง* page lists the topics that were most often wrong, the recent rounds, and the recent mistakes.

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
2. Add the file to `FILES` in `sw.js` and bump `VERSION`.
3. Run the checks below.

## Checks
```
node tools/check_banks.js                        # every question well formed, answer among the choices
python3 -m http.server 8765 --bind 127.0.0.1 &
node tools/ui_test.mjs http://127.0.0.1:8765/ shots/   # plays a round of each subject in headless Chrome
```
