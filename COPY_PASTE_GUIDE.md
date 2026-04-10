# 📋 Copy-Paste Guide for Documents

## How to Convert Markdown to Word/PPT with Proper Formatting

---

## METHOD 1: Using Pandoc (BEST - Perfect Formatting) ✅

### Step 1: Install Pandoc
```cmd
winget install pandoc
```
Or download from: https://pandoc.org/installing.html

### Step 2: Convert MD to DOCX
```cmd
cd "C:\Users\Shreshth\Documents\tracking game hand\CareerNavigator"

pandoc SRS_REPORT.md -o SRS_REPORT.docx

pandoc COMPLETE_PROJECT_REPORT.md -o COMPLETE_PROJECT_REPORT.docx

pandoc SEMESTER_WISE_ROADMAP_6_7_8.md -o SEMESTER_WISE_ROADMAP_6_7_8.docx
```

### Step 3: Open in Word
- Perfect formatting
- Tables preserved
- Headings styled
- Ready to print!

---

## METHOD 2: Using Online Converter (EASY) ✅

### Websites:
1. **Dillinger.io** (Best)
   - Go to: https://dillinger.io/
   - Paste your markdown
   - Click "Export as" → "Styled HTML" or "PDF"

2. **MarkdownToPDF.com**
   - Go to: https://www.markdowntopdf.com/
   - Upload .md file
   - Download PDF

3. **CloudConvert**
   - Go to: https://cloudconvert.com/md-to-docx
   - Upload .md file
   - Convert to DOCX

---

## METHOD 3: Copy-Paste to Word (Manual) 📝

### Step 1: Open Markdown File in VS Code
- Right-click file → Open with → VS Code
- Or use Kiro editor

### Step 2: Install Markdown Preview
- VS Code: Press `Ctrl+Shift+V` for preview
- Or install "Markdown Preview Enhanced" extension

### Step 3: Copy from Preview
- Select all content from preview
- Copy (Ctrl+C)
- Paste in Word (Ctrl+V)

### Step 4: Fix Formatting in Word
1. **Headings:**
   - Select heading text
   - Apply "Heading 1", "Heading 2", etc. styles

2. **Tables:**
   - Select table
   - Table Design → Apply style

3. **Code Blocks:**
   - Select code
   - Font: Consolas or Courier New
   - Background: Light gray

4. **Lists:**
   - Select list
   - Apply bullet/number formatting

---

## METHOD 4: Copy-Paste to PowerPoint 🎨

### For Text Content:

1. **Open PPT**
2. **Create Text Box**
3. **Paste Content**
4. **Format:**
   - Font: Calibri or Arial
   - Size: 18-24 for body, 32-44 for headings
   - Line spacing: 1.5

### For Tables:

1. **Copy table from markdown preview**
2. **In PPT:** Insert → Table
3. **Paste data**
4. **Apply table style**

### For Diagrams:

1. **Use diagram codes from ALL_DIAGRAMS_COMPLETE.md**
2. **Generate images from:**
   - PlantUML: https://www.plantuml.com/plantuml/uml/
   - dbdiagram.io: https://dbdiagram.io/
3. **Download PNG**
4. **Insert in PPT:** Insert → Pictures

---

## METHOD 5: Using Google Docs (Online) 🌐

### Step 1: Open Google Docs
- Go to: https://docs.google.com/

### Step 2: Install Markdown Extension
- Add-ons → Get add-ons
- Search "Docs to Markdown"
- Install

### Step 3: Paste Markdown
- Paste your markdown content
- Use extension to convert

### Step 4: Download
- File → Download → Microsoft Word (.docx)

---

## QUICK COMMANDS FOR ALL FILES

### Convert All Reports to Word:
```cmd
cd "C:\Users\Shreshth\Documents\tracking game hand\CareerNavigator"

pandoc SRS_REPORT.md -o SRS_REPORT.docx
pandoc COMPLETE_PROJECT_REPORT.md -o COMPLETE_PROJECT_REPORT.docx
pandoc SEMESTER_WISE_ROADMAP_6_7_8.md -o SEMESTER_WISE_ROADMAP_6_7_8.docx
pandoc PRESENTATION_GUIDE_HINGLISH.md -o PRESENTATION_GUIDE_HINGLISH.docx
pandoc VIVA_QUESTIONS_ANSWERS.md -o VIVA_QUESTIONS_ANSWERS.docx
```

### Convert to PDF:
```cmd
pandoc SRS_REPORT.md -o SRS_REPORT.pdf
pandoc COMPLETE_PROJECT_REPORT.md -o COMPLETE_PROJECT_REPORT.pdf
```

---

## FORMATTING TIPS FOR WORD/PPT

### Word Document:

1. **Page Setup:**
   - Margins: 1 inch all sides
   - Font: Times New Roman 12pt (body), Arial 14pt (headings)
   - Line spacing: 1.5

2. **Headings:**
   - Heading 1: 16pt, Bold
   - Heading 2: 14pt, Bold
   - Heading 3: 12pt, Bold

3. **Tables:**
   - Border: All borders
   - Header row: Bold, shaded background
   - Alternate row colors

4. **Code Blocks:**
   - Font: Courier New 10pt
   - Background: Light gray (#F5F5F5)
   - Border: 1pt solid gray

### PowerPoint:

1. **Slide Layout:**
   - Title slide: 44pt
   - Section headers: 32pt
   - Body text: 18-24pt
   - Use bullet points (max 6 per slide)

2. **Colors:**
   - Background: White or light blue
   - Text: Dark blue or black
   - Accent: Orange or green
   - Consistent theme throughout

3. **Images:**
   - High resolution (300 DPI)
   - Aligned properly
   - Captions below images

---

## SPECIFIC FILE INSTRUCTIONS

### For SRS_REPORT.md:
```cmd
# Best method: Pandoc
pandoc SRS_REPORT.md -o SRS_REPORT.docx --toc --number-sections

# This adds:
# - Table of contents
# - Numbered sections
# - Professional formatting
```

### For COMPLETE_PROJECT_REPORT.md:
```cmd
pandoc COMPLETE_PROJECT_REPORT.md -o COMPLETE_PROJECT_REPORT.docx --toc --number-sections --reference-doc=template.docx
```

### For Diagrams:
1. Open `ALL_DIAGRAMS_COMPLETE.md`
2. Copy each diagram code
3. Generate images from respective websites
4. Insert in document

---

## TROUBLESHOOTING

### Problem: Tables not aligned
**Solution:** 
- In Word: Table Tools → Layout → AutoFit → AutoFit to Contents
- Or manually adjust column widths

### Problem: Code blocks lose formatting
**Solution:**
- Select code
- Format → Font → Courier New
- Format → Paragraph → Indentation: 0.5"

### Problem: Headings not styled
**Solution:**
- Select heading
- Home → Styles → Apply appropriate heading style

### Problem: Images not showing
**Solution:**
- Generate images separately
- Insert manually: Insert → Pictures

---

## FINAL CHECKLIST

Before Submission:
- [ ] All headings properly styled
- [ ] Tables aligned and formatted
- [ ] Page numbers added
- [ ] Table of contents generated
- [ ] Images inserted and captioned
- [ ] Code blocks formatted
- [ ] Spell check done
- [ ] PDF version created
- [ ] File named properly
- [ ] Saved in correct folder

---

## RECOMMENDED WORKFLOW

1. **Use Pandoc** for initial conversion
2. **Open in Word** and review
3. **Fix any formatting issues**
4. **Add diagrams** (generate from codes)
5. **Generate table of contents**
6. **Add page numbers**
7. **Save as DOCX and PDF**
8. **Print preview** before final print

---

## QUICK LINKS

- Pandoc: https://pandoc.org/
- Dillinger: https://dillinger.io/
- PlantUML: https://www.plantuml.com/plantuml/uml/
- dbdiagram.io: https://dbdiagram.io/
- CloudConvert: https://cloudconvert.com/

---

**Sabse easy: Pandoc use kar, ek command me sab convert ho jayega!** 🚀
