# Recorder Guide - Project Progress

## Overview

Building a mobile-first web app to help learn recorder fingerings, with the ability to select key signatures to filter relevant notes.

## Current State

Project initialized with Vite + React + TypeScript. Directory structure is set up.

### Files Created ✅

#### Configuration

- [`/src/index.css`](src/index.css) - Updated with Tailwind CSS directives
- [`/tailwind.config.js`](tailwind.config.js) - Tailwind config with custom recorder/finger colors
- [`/postcss.config.js`](postcss.config.js) - PostCSS config for Tailwind

#### TypeScript Types

- [`/src/types/index.ts`](src/types/index.ts)
  - `NoteChar`: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B'
  - `NoteNumber`: 3 | 4 | 5 | 6 | 7
  - `Octave`: NoteNumber (representing octaves)
  - `OctaveNumber`: 4 | 5 | 6
  - `FingerOpening`: 'open' | '1' | '2' | '3' | '4'
  - `KeySignature`: 'C' | 'G' | 'D' | 'A' | 'E' | 'F' | 'Bb' | 'Eb' | 'Ab' | 'Db' | 'Gb' | 'F#' | 'C#' | 'G#' | 'D#' | 'A#'
  - `RecorderOctave`: 4th, 5th, or 6th octave note objects
  - `Note`: Single note with noteId, noteChar, and octave

#### Components

- [`/src/components/Header.tsx`](src/components/Header.tsx) - App header with title and subtitle
- [`/src/components/KeySignatureSelect.tsx`](src/components/KeySignatureSelect.tsx) - Dropdown to select key signature
  - Takes `selectedKey` prop and `onSelectKey` callback
  - Simple input field for key selection
- [`/src/components/FingeringChart.tsx`](src/components/FingeringChart.tsx) - Main fingering chart component
  - Takes `selectedKey` prop
  - Filters notes based on key signature
  - Displays sorted notes (high to low octave, then by note character)
  - Renders individual fingering cards
  - **Status: Placeholder implementation** (needs actual fingering data)

#### Main App

- [`/src/App.tsx`](src/App.tsx) - Main app component
  - Manages `selectedKey` state
  - Renders Header, KeySignatureSelect, and FingeringChart sections

## Work Remaining

### 1. Data Layer - Placeholder Fingerings

- **File**: `/src/data/fingeringsData.ts`
- **Status**: Needs to be created
- **What it should contain**:
  - Map/object of notes to fingerings
  - `getFilteredNotes(key: KeySignature)` function to filter notes based on selected key
  - Each fingering should include:
    - Note ID
    - Note character
    - Octave
    - Finger openings for all holes (thumb: 'open'/'1', hole1: 'open'/'1'/'2'/'3'/'4', etc.)

### 2. Key Signature Logic

- **File**: `/src/data/keySignatures.ts`
- **Status**: Needs to be created
- **What it should contain**:
  - Map of key signatures to altered notes
  - Example: C major = no alterations, G major = { 'F': 'F#' }, D major = { 'B': 'B' }, etc.
  - Function to filter out notes with alterations for the selected key

### 3. Styling Components

- **File**: `/src/components/FingeringChart.tsx` styling
- **Status**: Needs styling
- **What needs to be styled**:
  - Finger holes layout (5 holes + thumb)
  - Visual distinction between open holes and closed holes
  - Color coding for thumb (darker) vs fingers (lighter)
  - Compact, mobile-friendly card design

### 4. Additional Component

- **File**: `/src/components/NoteCard.tsx`
- **Status**: Not created
- **What it should do**: Individual note display card (may be used for future features)

### 5. Refactor FingeringChart

- **File**: `/src/components/FingeringChart.tsx`
- **Status**: Syntax error needs fixing (missing closing brace in className)
- **Then**: Connect to real data once fingeringsData is ready

### 6. App Styling

- **File**: `/src/App.css`
- **Status**: Has default Vite styles, needs replacement with mobile-first Tailwind styles
- **What needs to be styled**:
  - App layout (mobile-first)
  - Header component
  - Key signature section
  - Fingering section/cards

### 7. Documentation

- Update README with installation and usage instructions
- Add notes about how the app works
- Include placeholder note the fingerings are stubs

## Technical Notes

### Design Decisions

- Mobile-first approach using Tailwind CSS
- All client-side rendering (GitHub Pages ready)
- Minimal dependencies (React + Vite + Tailwind)
- TypeScript for type safety

### Recorder Range Considerations

- Standard recorder ranges: 4th, 5th, 6th octaves
- 4th octave: C4 to B4 (no thumb holes used)
- 5th octave: C5 to B5 (thumb holes used, 6 holes + thumb)
- 6th octave: C6 to G6 or A6 (thumb holes used, more extended range)

### File Structure

```
src/
├── components/
│   ├── FingeringChart.tsx
│   ├── Header.tsx
│   ├── KeySignatureSelect.tsx
│   └── NoteCard.tsx
├── data/
│   ├── fingeringsData.ts      <-- TO CREATE
│   └── keySignatures.ts       <-- TO CREATE
├── styles/
│   └── (empty, styles in components)
└── types/
    └── index.ts
```

## Next Steps

1. Create `fingeringsData.ts` with placeholder fingerings
2. Create `keySignatures.ts` with key signature logic
3. Fix `FingeringChart.tsx` syntax error
4. Connect components to real data
5. Style all components with Tailwind
6. Test on mobile device
7. Deploy to GitHub Pages

## Todo Checklist

- [ ] Create `/src/data/fingeringsData.ts`
- [ ] Create `/src/data/keySignatures.ts`
- [ ] Fix `FingeringChart.tsx` syntax error
- [ ] Create `/src/components/NoteCard.tsx`
- [ ] Style `Header.tsx`
- [ ] Style `KeySignatureSelect.tsx`
- [ ] Style `FingeringChart.tsx`
- [ ] Style `App.tsx`
- [ ] Update `index.css` with custom styles (remove placeholder content)
- [ ] Update `README.md` with documentation
- [ ] Test build
- [ ] Test on mobile
- [ ] Deploy to GitHub Pages
