import {
  BookMarked,
  ClipboardCheck,
  Contrast,
  Database,
  FileText,
  FolderOpen,
  Languages,
  Layers,
  Lock,
  MessageSquare,
  Quote,
  Scissors,
  Search,
  ShieldCheck,
  Upload,
  type LucideIcon,
} from "lucide-react";

export type ContentItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type StepItem = ContentItem & { points: string[] };

export type ScenarioItem = ContentItem & { prompt: string };

export type FaqItem = { question: string; answer: string };

export const PROOF_POINTS: ContentItem[] = [
  {
    icon: FileText,
    title: "PDF and DOCX",
    description: "Text-based notes, up to the size limit.",
  },
  {
    icon: Quote,
    title: "Cited answers",
    description: "The page or section behind every answer.",
  },
  {
    icon: Languages,
    title: "Bangla and English",
    description: "Notes and questions in either language.",
  },
  {
    icon: Layers,
    title: "Revise, not just read",
    description: "Summaries, flashcards and quizzes.",
  },
];

export const LANDING_STEPS: ContentItem[] = [
  {
    icon: Upload,
    title: "Upload a PDF or document",
    description:
      "Add text-based PDF or DOCX notes. Jiggasha reads and indexes them for you.",
  },
  {
    icon: Layers,
    title: "Generate notes, summaries and quizzes",
    description:
      "Create summaries, flashcards and quizzes from any ready document.",
  },
  {
    icon: MessageSquare,
    title: "Chat and study with citations",
    description:
      "Ask questions and open the exact page or section behind each answer.",
  },
];

export const TRUST_HIGHLIGHTS: ContentItem[] = [
  {
    icon: ShieldCheck,
    title: "Grounded in your sources",
    description:
      "Answers come only from the documents you upload. Not found is an honest answer.",
  },
  {
    icon: Lock,
    title: "Private and under your control",
    description:
      "Your files belong to your account only, and you can delete them at any time.",
  },
  {
    icon: Contrast,
    title: "Distraction-free reading",
    description:
      "A calm dark theme by default, with a warm light theme one click away.",
  },
  {
    icon: Languages,
    title: "Bangla and English",
    description:
      "Notes, questions and answers in either language render cleanly.",
  },
];

export const TRUST_PRINCIPLES: ContentItem[] = [
  {
    icon: ShieldCheck,
    title: "Grounded",
    description:
      "Answers are written from passages found in your own documents, not from the open internet.",
  },
  {
    icon: Quote,
    title: "Traceable",
    description:
      "Every answer points to the page or section it used, with the excerpt, so you can check it.",
  },
  {
    icon: Lock,
    title: "Private",
    description:
      "Your documents, chats and study materials are visible only to your account.",
  },
];

export const WORKFLOW_STEPS: StepItem[] = [
  {
    icon: Upload,
    title: "Upload PDFs and documents",
    description: "Start with the notes you already have.",
    points: [
      "PDF and DOCX files are supported, up to the size limit shown in the upload dialog.",
      "Only text-based files work. Scanned documents are not supported yet.",
      "Files are read in the background and marked Ready when they can be searched.",
    ],
  },
  {
    icon: Layers,
    title: "Generate summaries, notes and quizzes",
    description: "Pick a ready document and choose what to create.",
    points: [
      "Summaries come in short, medium and detailed lengths.",
      "Flashcard sets and quizzes let you practise recall instead of only rereading.",
      "Everything you generate is saved and can be exported.",
    ],
  },
  {
    icon: MessageSquare,
    title: "Chat with source citations",
    description:
      "Ask in Bangla or English and check the answer against your notes.",
    points: [
      "Search all your notes, one subject, or a handful of chosen documents.",
      "Each answer shows numbered citations that open the page or section it used.",
      "If your notes do not contain the answer, Jiggasha says so.",
    ],
  },
  {
    icon: FolderOpen,
    title: "Review and organise your materials",
    description: "Keep your study space tidy as it grows.",
    points: [
      "Group documents into subjects, for example one per course.",
      "Rename or move documents, and reopen old chats, summaries and quizzes.",
      "Delete anything you no longer need.",
    ],
  },
];

export const PIPELINE: ContentItem[] = [
  {
    icon: FileText,
    title: "Read",
    description:
      "The text is extracted page by page. Files that cannot be read are rejected before anything is stored.",
  },
  {
    icon: Scissors,
    title: "Split",
    description:
      "The text is cut into passages along paragraphs. In DOCX files a heading always starts a new passage.",
  },
  {
    icon: Database,
    title: "Index",
    description:
      "Each passage is made searchable by an AI service. The document is marked Ready when this is done.",
  },
  {
    icon: Search,
    title: "Retrieve",
    description:
      "When you ask, the best passages from your documents are found. If none are good enough, no answer is written.",
  },
];

export const SCENARIOS: ScenarioItem[] = [
  {
    icon: ClipboardCheck,
    title: "Exam preparation",
    description:
      "Generate a quiz from a chapter, find the weak spots, then ask follow-up questions and check the source page.",
    prompt: "Why does the rate of photosynthesis fall at high temperature?",
  },
  {
    icon: BookMarked,
    title: "Lecture notes",
    description:
      "Summarise a long lecture handout, then turn it into flashcards for quick daily revision.",
    prompt: "Summarise this lecture in a short version.",
  },
  {
    icon: MessageSquare,
    title: "Research and reading",
    description:
      "Ask what a paper says about one topic and jump straight to the passage to read it in context.",
    prompt: "What does this paper say about its limitations?",
  },
];

export const LANDING_FAQ: FaqItem[] = [
  {
    question: "What can I upload?",
    answer:
      "Text-based PDF and DOCX files, up to the size limit shown in the upload dialog. Scanned documents and photos of pages are not supported yet.",
  },
  {
    question: "Where do the answers come from?",
    answer:
      "Only from passages of the documents you upload. If nothing relevant is found, Jiggasha tells you instead of guessing.",
  },
  {
    question: "Is my data private?",
    answer:
      "Your documents, chats and study materials are visible only to your account. To process your notes, their text is sent to third-party AI services, so only upload material you are comfortable sharing that way.",
  },
  {
    question: "Which languages work?",
    answer:
      "Bangla and English are the focus, in notes, questions and answers. Answers can be weaker in Bangla when a backup model is used, and the chat shows a badge when that happens.",
  },
  {
    question: "Can I take my materials with me?",
    answer:
      "Flashcard sets export as CSV or JSON, and summaries export as Markdown files.",
  },
];

export const TRUST_FAQ: FaqItem[] = [
  {
    question: "Can the AI make mistakes?",
    answer:
      "Yes. It can misread a passage. That is why every answer shows its source: open it and read the passage in context.",
  },
  {
    question: "Who can see my notes?",
    answer:
      "Only your account in Jiggasha. The AI services used for processing receive the text they need to do the work.",
  },
  {
    question: "What happens when I delete a document?",
    answer:
      "Its file, passages and search index are removed. Older chats keep their cited excerpts until you delete those chats.",
  },
  {
    question: "Why did Jiggasha say it could not find an answer?",
    answer:
      "No passage in the selected documents matched your question well enough. Try rephrasing, or check that the chat searches the right documents.",
  },
  {
    question: "Does it work with scanned notes?",
    answer:
      "Not yet. Only text-based PDF and DOCX files can be read. A scanned file is rejected with a clear message.",
  },
];
