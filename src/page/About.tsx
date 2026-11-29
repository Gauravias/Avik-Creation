import { useState } from 'react';
import type { FC } from 'react';
import { PhoneCall, Sparkles } from 'lucide-react';

interface AboutPageProps {
  companyName?: string;
  imageSrc?: string;
  onStartProject?: () => void;
}

const SECTIONS = [
  {
    heading: 'Introduction',
    body: 'Self book publishing has revolutionized the world of writing and given aspiring authors the opportunity to share their stories and ideas with a global audience. With the advent of digital technology and online platforms, self-publishing has become an accessible and viable option for writers. In this comprehensive guide, we explore how self book publishing works alongside book publishing, book printing, digital marketing, content creation, book design, poster design, markup design, website design, and app design at Vagmine Books (Est. 2021).',
  },
  {
    heading: 'Understanding Self Book Publishing',
    body: 'Self book publishing refers to the process of independently publishing and distributing your book without the involvement of traditional publishing houses. It empowers authors to have complete control over their work, from writing and editing to cover design and marketing strategies. By self-publishing, authors can retain higher royalties, maintain creative control, and reach readers directly.',
  },
  {
    heading: 'Polishing Your Manuscript',
    body: "Before venturing into self book publishing, it's crucial to ensure your manuscript is of the highest quality. Pay attention to grammar, spelling, and sentence structure. Consider hiring professional editors or utilizing editing tools to refine your work. A well-polished manuscript will enhance your credibility and increase the chances of attracting readers.",
  },
  {
    heading: 'Designing an Eye-Catching Cover',
    body: 'Creating a visually appealing book cover is essential to grab readers’ attention in a competitive market. Invest in a professional book cover designer or utilize online tools—and pair it with strong poster design—to create a compelling cover that accurately represents your book’s genre and content. An enticing cover can significantly impact potential readers’ decision to explore your book further.',
  },
  {
    heading: 'Formatting and Typesetting',
    body: 'Proper formatting and typesetting are crucial to ensure a smooth reading experience. Utilize industry-standard formatting guidelines, book design, and markup design to optimize your book’s layout, font choice, and spacing. Always test the readability of your book across various print and digital formats to reach a wider audience.',
  },
  {
    heading: 'Selecting the Right Distribution Channels',
    body: 'An essential aspect of self-publishing and book printing is choosing the right distribution channels. Online marketplaces and print-on-demand options help authors and publishers reach readers across regions while keeping workflows flexible for eBook, paperback, and print editions.',
  },
  {
    heading: 'Implementing Effective Marketing Strategies',
    body: 'Marketing plays a vital role in gaining visibility for your book and brand. Develop a marketing plan that includes digital marketing, online promotion, content creation, social media engagement, book reviews, author interviews, and outreach to connect with your target audience and build long-term success.',
  },
  {
    heading: 'Building an Author Platform',
    body: 'Establishing a strong online presence is crucial for authors, educators, and businesses. Dedicated website design and app design help showcase your work, share updates, engage readers directly, and grow organic visibility.',
  },
  {
    heading: 'Engaging with the Writing Community',
    body: 'Networking with fellow authors, writing groups, designers, and industry professionals provides valuable support and guidance. Collaborating on launches, workshops, and community discussions helps build credibility and steady creative momentum.',
  },
  {
    heading: 'Conclusion',
    body: 'Self book publishing and modern creative production offer exciting opportunities to bring ideas to life. With dedication, consistency, and reliable execution across book publishing, book printing, digital marketing, content creation, book design, poster design, markup design, website design, and app design, creators can share their work with confidence.',
  },
];

export const About: FC<AboutPageProps> = ({
  companyName = 'Vagmine Books',
  imageSrc = '/about.png',
  onStartProject,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <main
      id="about-page"
      className="min-h-screen w-full overflow-x-clip bg-white px-4 py-10 text-slate-900 transition-colors duration-300 sm:px-6 lg:px-8 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vbFadeSlide {
          0% {
            opacity: 0;
            transform: translate3d(0, 12px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .vb-fade-slide {
          animation: vbFadeSlide 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-fade-slide {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-4xl">
        {/* Top Centered Intro */}
        <div className="vb-fade-slide text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
            <Sparkles className="h-3 w-3 text-[#E85D04] dark:text-[#FF7300]" />
            <span>About Us</span>
          </span>

          <h1 className="mt-3.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            <span className="font-normal text-slate-500 dark:text-slate-400">Welcome to</span>{' '}
            <span className="font-black text-slate-950 dark:text-white">{companyName}</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            At present, as a publishing and creative studio in India established in 2021,{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">{companyName}</strong>{' '}
            offers eBook and paperback creation and publishing, book printing, and distribution,
            alongside digital marketing, content creation, book design, poster design, markup
            design, website design, and app design for authors and businesses.
          </p>
        </div>

        {/* Who We Are + Get to Know Us + CTA */}
        <div className="vb-fade-slide mt-10" style={{ animationDelay: '80ms' }}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
            <Sparkles className="h-3 w-3 text-[#E85D04] dark:text-[#FF7300]" />
            <span>Who We Are</span>
          </span>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Get to{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">Know Us</span>
            </h2>

            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#E85D04] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Book a call</span>
            </button>
          </div>

          {/* Clean Rounded Photo */}
          <div className="group mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-[#111827]">
            {!imageError ? (
              <img
                src={imageSrc}
                alt={`${companyName} studio`}
                onError={() => setImageError(true)}
                className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-[320px]"
              />
            ) : (
              <div className="flex h-[220px] w-full items-center justify-center text-sm font-semibold text-slate-500 sm:h-[320px]">
                {companyName} · Est. 2021
              </div>
            )}
          </div>

          {/* Caption Below Image */}
          <p className="mx-auto mt-3.5 max-w-2xl text-center text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
            {companyName} aims to provide a practical, scalable creative and publishing workflow
            for new authors and growing brands across print, digital, web, and app solutions.
          </p>
        </div>

        <hr className="my-8 border-slate-200/80 dark:border-slate-800/80" />

        {/* Clean Sections Flow */}
        <div className="vb-fade-slide space-y-5" style={{ animationDelay: '140ms' }}>
          {SECTIONS.map((sec) => (
            <section key={sec.heading}>
              <h3 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                {sec.heading}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default About;