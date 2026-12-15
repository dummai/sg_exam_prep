# Brief for writing one question bank (your task message names SUBJECT, FILE, ID, EXAM DATE)

## Context
This app helps a Grade 1 (ป.1) Thai child, a 6–7 year old at Saint Gabriel's College (Thai + IEP English programme), practise for the semester 2/2569 midterm. It runs on iPad Safari and is already live. Every round draws random questions from a subject's bank. The parent wants:
- new questions generated from the **curriculum booklet** (the school's teaching plan) for the content, and
- the child's **worksheet photos** (already transcribed) for the question **format and style**.

## Read first (read-only)
- App root: `/run/media/dumrong/hdd2/SG_ExamPrep/app/`
- Engine and helpers: `engine/util.js` (SG.register, rnd, pick, shuffle, sample, options, nearNums, numWord, thaiDigits, thaiWord, clockSVG, groupsHTML) and `engine/app.js` (how each question type renders).
- Example banks to copy the structure from: `banks/history.js` (Thai, fixed items) and `banks/english_ess.js` (English, mix of generated and fixed items).
- Curriculum booklet text: `/run/media/dumrong/hdd2/SG_ExamPrep/curriculum_plan.txt`. Find your subject's section and its "รายละเอียดการสอบ / Examination Details" midterm column. NOTE: the PDF text layer drops the vowel ำ (it shows as า, e.g. "คาคล้องจอง" = คำคล้องจอง, "จานวน" = จำนวน). Always write correct Thai.
- Worksheet transcriptions: `/run/media/dumrong/hdd2/SG_ExamPrep/transcripts/part_00.md` … `part_05.md`. Grep for `Subject: <your subject>` and read every matching section, including the "WRONG:" notes (topics the child got wrong deserve extra items and a helpful `explain`).

## Your output: ONE new file, `app/banks/<FILE>`
It must be an IIFE that calls:
```js
SG.register({ id: '<ID>', name: '<display name>', icon: '<one emoji>', color: '<hex>', exam: '<EXAM DATE>', lang: 'th' | 'en',
  pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); } });
```
Each question object has these fields:
- `id`: unique and stable, built from the content.
- `topic`: a short label matching the midterm sub-topics in the booklet.
- `type`: one of
  - `choice`: needs `choices` (2–4 strings) and an `answer` that is exactly one of them.
  - `number`: needs an integer `answer` 0–9999. The child enters it on a keypad.
  - `write`: Apple Pencil writing, self-checked against `answer`. Set `lines: 'line' | 'four' | 'box'`. Use it for spelling and writing words.
  - `match`: needs `pairs` of [left, right], 3–4 pairs, with every right side distinct.
  - `read`: a read-aloud sentence in `prompt`.
- `prompt`: HTML. Wrap a blank as `<span class="blank"></span>` and big text as `<span class="big">`.
- Optional fields:
  - `pic`: emoji or HTML shown under the prompt.
  - `say`: the text the 🔊 button speaks. Set it to `false` when speaking would give the answer away.
  - `sayLang`: `'th' | 'en' | 'zh'`. Use this when the script is in a different language from the question.
  - `explain`: a short child-friendly hint shown when the answer is wrong. Use Thai for Thai subjects.
  - `show`: the answer text to display if it differs from `answer`.
  - `listen: true`: show a Play button for a listening exercise. Supply an explicit `say` script in plain text. A parent can read the script aloud if device speech fails. For audio-only exercises, keep the script out of the visible prompt.
  - `secs`: estimated seconds.

## Content rules
- Cover **every midterm sub-topic** listed in the booklet for your subject. Aim for **at least 120 distinct questions** per pool, or fewer only if the topic is genuinely small (e.g. สุขศึกษา ≥ 80). Use generators with random variation where the content allows it, so repeated rounds feel new.
- Mirror the worksheet formats you find in the transcripts: same instructions, same kinds of options, the same ✓/✗, matching and fill-blank styles. Questions must be **new**: vary names, numbers, pictures (emoji) and wording, and don't only copy the sheets.
- Level: Grade 1. Short sentences, emoji pictures, 3 options like the school's 3-choice tests.
- **Accuracy is critical.** Every answer must be unambiguously correct and match what the school teaches; a parent will rely on it. If you are not sure a fact or a Thai spelling is right, leave the item out. For Thai: check spelling, มาตราตัวสะกด categories and คำคล้องจอง carefully, and never invent words.
- Distractors must be clearly wrong, never a second acceptable answer.
- Do not use the child's name or photos anywhere.

## Verify before finishing
Run from the app root: `node tools/check_banks.js banks/<FILE>`. It must print `all questions OK` and list your topics. Fix every problem it reports. Also re-read 20 random generated questions yourself (`node -e` that prints `pool()` items) and check that their answers are correct.

## Do NOT
Edit any other file, including index.html, sw.js and the other banks, or touch git, push or deploy. Work only on your one file.

## Report
- the file path and the question count per topic, taken from the checker output
- which booklet sub-topics you covered, and any you skipped and why
- items you left out because you were unsure
