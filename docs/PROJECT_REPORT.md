# PharmaStudy — Project report

Faculty of Pharmacy · MSA University · CS100 University Project

## 1. Problem and objective

Introductory pharmacy study requires students to connect medication names with their classifications, uses, mechanisms and side effects. These facts can be difficult to recall when they are spread across separate notes. PharmaStudy provides a compact, searchable learning workspace with active recall and a self-assessment quiz.

The project is intended for educational study. It does not diagnose conditions, recommend treatment or provide dosing instructions. Learners should consult the linked references for full warnings and complete drug information.

## 2. Solution

The overview provides direct access to the library, flashcards and quiz while showing progress saved in the current browser. The drug library contains 24 profiles with a search field and category filter. Opening a profile reveals its classification, general educational uses, mechanism, side effects and source links.

The flashcard workspace presents a medication name on the front and its key facts on the back. Learners can move through the deck and mark cards as learned or needing review. The quiz contains 30 multiple-choice questions with four options each. It provides feedback after each answer and calculates the final percentage from correct answers.

## 3. Implementation and design

The site uses semantic HTML, responsive CSS and plain JavaScript. A small hash-based navigation system switches between views. The data file contains the drug profiles and question definitions. Browser localStorage saves card status and completed quiz results. The site requires no backend or paid API.

The visual system uses white, emerald and light gray surfaces, consistent icons and an original capsule illustration. The interface adapts to narrow screens with a collapsible navigation menu. Focus indicators, labeled controls and reduced-motion preferences support accessible interaction.

## 4. Sources and evaluation

MedlinePlus drug pages supplied the primary educational references. DailyMed label sections were also consulted where available for mechanism details. The summaries are intentionally brief and omit many warnings and interactions. Faculty review remains advisable before classroom use.

Browser tests exercised navigation, search, filters, profile dialogs, flashcard status, quiz feedback, scoring, restart and local persistence. Tests also checked mobile navigation, horizontal overflow at selected viewport widths and browser console errors. The recorded results and limitations appear in the test report.

## 5. Conclusion

PharmaStudy combines reference browsing, recall practice and self-assessment in a static site that can be hosted on GitHub Pages. Future work could include faculty-reviewed content expansion, additional question types and broader accessibility testing.
