import {
  BookMarked,
  ClipboardCheck,
  Contrast,
  FolderOpen,
  Languages,
  Layers,
  Lock,
  MessageSquare,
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

export const CORE_FEATURES: ContentItem[] = [
  {
    icon: MessageSquare,
    title: "Source-grounded chat",
    description:
      "Ask a question and get an answer written only from your notes, with a citation for every claim.",
  },
  {
    icon: BookMarked,
    title: "Summaries and study notes",
    description:
      "Turn long PDFs and documents into short, medium or detailed summaries.",
  },
  {
    icon: ClipboardCheck,
    title: "Interactive quizzes",
    description:
      "Test yourself with multiple-choice questions and see the page each answer came from.",
  },
  {
    icon: FolderOpen,
    title: "Document management",
    description:
      "Group notes into subjects, track processing status and keep every chat in one place.",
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

export const WORKFLOW_STEPS: StepItem[] = [
  {
    icon: Upload,
    title: "Step 1: Upload PDFs and documents",
    description: "Start with the notes you already have.",
    points: [
      "PDF and DOCX files are supported, up to the size limit shown in the upload dialog.",
      "Only text-based files work. Scanned documents are not supported yet.",
      "Files are read in the background and marked Ready when they can be searched.",
    ],
  },
  {
    icon: Layers,
    title: "Step 2: Generate summaries, notes and quizzes",
    description: "Pick a ready document and choose what to create.",
    points: [
      "Summaries come in short, medium and detailed lengths.",
      "Flashcard sets and quizzes let you practise recall instead of only rereading.",
      "Everything you generate is saved and can be exported.",
    ],
  },
  {
    icon: MessageSquare,
    title: "Step 3: Chat with source citations",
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
    title: "Step 4: Review and organise your materials",
    description: "Keep your study space tidy as it grows.",
    points: [
      "Group documents into subjects such as one per course.",
      "Rename or move documents, and reopen old chats and summaries.",
      "Delete anything you no longer need.",
    ],
  },
];

export const SCENARIOS: ContentItem[] = [
  {
    icon: ClipboardCheck,
    title: "Exam preparation",
    description:
      "Generate a quiz from a chapter, find the weak spots, then ask follow-up questions and check the source page.",
  },
  {
    icon: BookMarked,
    title: "Lecture notes",
    description:
      "Summarise a long lecture handout, then turn it into flashcards for quick daily revision.",
  },
  {
    icon: MessageSquare,
    title: "Research and reading comprehension",
    description:
      "Ask what a paper says about one topic and jump straight to the passage to read it in context.",
  },
];
