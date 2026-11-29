import { useState } from 'react';
import type { FC } from 'react';
import { Plus, X } from 'lucide-react';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface FaqProps {
  companyName?: string;
  whatsappNumber?: string;
  items?: FaqEntry[];
}

const DEFAULT_FAQS: FaqEntry[] = [
  {
    id: 'faq-who',
    question: 'What is Vagmine Books and how does it work?',
    answer:
      'Established in 2021, Vagmine Books brings book publishing, book printing, digital marketing, content creation, book design, poster design, markup design, website design, and app design together in one place for authors, creators, and growing brands.',
  },
  {
    id: 'faq-process',
    question: 'How do I start a publishing or design project with Vagmine Books?',
    answer:
      'Starting is straightforward. Share your manuscript or project brief with us, review the layout, cover, and proof stages together, and once everything is approved, move smoothly into printing, launch, and distribution.',
  },
  {
    id: 'faq-services',
    question: 'Do you offer both book publishing/printing and web, app, poster, and marketing work?',
    answer:
      'Yes. Along with book publishing and book printing, our team handles book design, poster design, markup design, content creation, digital marketing, website design, and app design so your work stays connected under one roof.',
  },
  {
    id: 'faq-isbn-formats',
    question: 'Which book formats and edition details are supported?',
    answer:
      'We support print and digital formats including paperback, hardcover, and eBook editions, with clear ISBN and production guidance tailored to your publishing goals.',
  },
  {
    id: 'faq-rights-royalty',
    question: 'Who keeps book rights and how does royalty tracking work?',
    answer:
      'Creators retain ownership of their original work with transparent reporting and clear royalty terms across published editions.',
  },
  {
    id: 'faq-custom-scope',
    question: 'Can I book a single service or a complete all-in-one package?',
    answer:
      'Yes. Whether you need a single cover, poster, markup layout, website, or app—or end-to-end publishing, printing, content, and marketing—we tailor the scope to what you need.',
  },
];

export const Faq: FC<FaqProps> = ({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  items = DEFAULT_FAQS,
}) => {
  const [openId, setOpenId] = useState<string>(items[1]?.id ?? items[0]?.id ?? '');

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ${companyName}, I have a question regarding your services.`
  )}`;

  return (
    <section
      id="faq"
      className="w-full bg-[#FFFDF9] py-14 text-slate-900 transition-colors duration-300 sm:py-20 dark:bg-[#090d16] dark:text-slate-100"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left "Questions?" & Right Contact Prompt */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 className="text-4xl font-light tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Questions<span className="font-semibold text-[#E85D04] dark:text-[#FF7300]">?</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-md text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              If you have questions, we have answers for you here. In case we don&apos;t, please
              feel free to reach out to {companyName} (Est. 2021) directly on{' '}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E85D04] underline decoration-[#E85D04]/40 underline-offset-4 transition hover:text-[#F48C06] dark:text-[#FF7300] dark:decoration-[#FF7300]/40 dark:hover:text-[#FFA600]"
              >
                WhatsApp (+{whatsappNumber})
              </a>
              .
            </p>
          </div>
        </div>

        {/* Main Row: Left "General questions" & Right Accordion List */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-normal tracking-tight text-slate-800 sm:text-3xl dark:text-slate-200">
              General questions
            </h3>
          </div>

          <div className="w-full border-t border-slate-300/90 lg:col-span-6 dark:border-slate-800">
            {items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-slate-300/90 py-4 sm:py-5 dark:border-slate-800"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span
                      className={`text-sm font-bold leading-snug transition-colors sm:text-base ${
                        isOpen
                          ? 'text-[#E85D04] dark:text-[#FF7300]'
                          : 'text-slate-900 hover:text-[#E85D04] dark:text-slate-100 dark:hover:text-[#FFA600]'
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 ${
                        isOpen
                          ? 'text-[#E85D04] dark:text-[#FF7300]'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-2.5 pr-8 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;