# Implementation Plan

- [ ] 1. Write bug condition exploration test
  - **Property 1: Bug Condition** - Mention Teman Tidak Muncul di Caption
  - **CRITICAL**: This test MUST FAIL on unfixed code — failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior — it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bug exists
  - **Scoped PBT Approach**: Scope the property to the concrete failing case — any `captionTemplate` that does NOT contain `@temen1 @temen2 @temen3 @temen4 @temen5`
  - Bug Condition (from design): `isBugCondition(captionTemplate)` = `NOT contains(captionTemplate, "@temen1 @temen2 @temen3 @temen4 @temen5")`
  - Test: render `CaptionPanel` with the current (unfixed) `captionTemplate` from `siteConfig.ts`, fill all 5 friend fields (e.g. `["budi", "ani", "cici", "dodi", "eka"]`), and assert that `previewText` contains `@budi` — this assertion SHOULD FAIL on unfixed code
  - Also test with all fields empty: assert `previewText` contains `@temen1` — this should also FAIL on unfixed code
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS (this is correct — it proves the bug exists)
  - Document counterexamples found (e.g., "`previewText` does not contain `@budi` even though all friend fields are filled")
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Substitusi Nama, Sekolah, dan Clipboard Tidak Berubah
  - **IMPORTANT**: Follow observation-first methodology
  - Observe: with current (unfixed) `captionTemplate`, fill Nama = `"Ahmad Fauzi"` → `previewText` contains `"Ahmad Fauzi"` at the `[Nama]` position
  - Observe: fill Asal Sekolah = `"SDIT Nurul Fikri"` → `previewText` contains `"SDIT Nurul Fikri"` at the `[Asal Sekolah]` position
  - Observe: input teman `"@budi"` → `friendMentions` produces `@budi` (not `@@budi`); input `"budi"` → produces `@budi`
  - Observe: input teman `""` (empty) for position i → `friendMentions` produces `@temeni` as fallback
  - Write property-based test: for all non-empty nama/sekolah strings, substitution of `[Nama]` and `[Asal Sekolah]` works correctly and identically before and after fix (Preservation Requirements 3.1)
  - Write property-based test: for all friend username inputs (with/without `@`), normalisasi prefix `@` always results in exactly one `@` (Preservation Requirements 3.4)
  - Verify tests PASS on UNFIXED code
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 3. Fix: tambah placeholder mention teman ke `captionTemplate`

  - [ ] 3.1 Implement the fix
    - Open `src/config/siteConfig.ts`
    - Locate `siteConfig.twibbon.captionTemplate`
    - Find the segment `SEVEN SKIES 2027\n\n#sevenskies27 #rohis #lomba #islami #ifbs` at the end of the template string
    - Insert `Tag temanmu untuk ikut bergabung! 🌟\n@temen1 @temen2 @temen3 @temen4 @temen5\n\n` between `SEVEN SKIES 2027\n\n` and `#sevenskies27 #rohis #lomba #islami #ifbs`
    - Final segment after fix: `...SEVEN SKIES 2027\n\nTag temanmu untuk ikut bergabung! 🌟\n@temen1 @temen2 @temen3 @temen4 @temen5\n\n#sevenskies27 #rohis #lomba #islami #ifbs`
    - No changes to any other file (`CaptionPanel.tsx`, `TwibbonStudio.tsx`, or others)
    - _Bug_Condition: `isBugCondition(captionTemplate)` = `NOT contains(captionTemplate, "@temen1 @temen2 @temen3 @temen4 @temen5")` from design_
    - _Expected_Behavior: after fix, `previewText` contains `friendMentions` result — user-entered usernames (with `@`) or fallback `@temen1`–`@temen5` for empty fields — at the mention position in caption_
    - _Preservation: substitution of `[Nama]` and `[Asal Sekolah]`, clipboard copy, error handling, and `@` normalization must remain identical_
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ] 3.2 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Mention Teman Muncul di Caption
    - **IMPORTANT**: Re-run the SAME test from task 1 — do NOT write a new test
    - The test from task 1 encodes the expected behavior (mention appears in `previewText`)
    - Run bug condition exploration test from step 1 against fixed code
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed — `.replace()` now finds the placeholder and substitutes `friendMentions` correctly)
    - _Requirements: 2.1, 2.2, 2.3_

  - [ ] 3.3 Verify preservation tests still pass
    - **Property 2: Preservation** - Perilaku Substitusi dan Clipboard Tidak Berubah
    - **IMPORTANT**: Re-run the SAME tests from task 2 — do NOT write new tests
    - Run preservation property tests from step 2 against fixed code
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions — `[Nama]`, `[Asal Sekolah]`, clipboard, and `@` normalization behave identically)
    - Confirm all tests still pass after fix

- [ ] 4. Checkpoint — Ensure all tests pass
  - Ensure all tests pass; ask the user if questions arise
