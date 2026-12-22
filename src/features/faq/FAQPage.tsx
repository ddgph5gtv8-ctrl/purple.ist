'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import Link from 'next/link';

import { Section } from '@/components/shared/Section';
import { Badge } from '@/components/ui/badge';
import { Heading } from '@/components/ui/heading';
import { faqCategories } from '@/features/faq/faq-data';

export function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  useEffect(() => {
    if (openQuestion !== null || pendingQuestion === null) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpenQuestion(pendingQuestion);
      setPendingQuestion(null);
    }, 250);

    return () => window.clearTimeout(timer);
  }, [openQuestion, pendingQuestion]);

  const toggleQuestion = (questionId: string) => {
    if (openQuestion === questionId) {
      setOpenQuestion(null);
      setPendingQuestion(null);
      return;
    }

    if (openQuestion !== null) {
      setOpenQuestion(null);
      setPendingQuestion(questionId);
      return;
    }

    setOpenQuestion(questionId);
    setPendingQuestion(null);
  };

  return (
    <main id="main-content" className="bg-[#050505] text-white">
      <Section className="pb-20 pt-20 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <Badge variant="primary">SIKÇA SORULAN SORULAR</Badge>
          <Heading as="h1" level="h1" className="mt-5 max-w-3xl text-balance text-white">
            Purple hakkında merak edilenler
          </Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
            Purple&apos;ın hizmetleri, iletişim yaklaşımı, fuar deneyimi ve yapay zekâ destekli görünürlük çalışmaları hakkında merak ettiklerinizi yanıtladık.
          </p>

          <div className="mt-14 space-y-12 md:mt-16 md:space-y-16">
            {faqCategories.map((category) => (
              <section key={category.title} aria-labelledby={`faq-category-${category.title}`}>
                <h2
                  id={`faq-category-${category.title}`}
                  className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-zinc-500"
                >
                  {category.title}
                </h2>

                <div className="border-t border-white/10">
                  {category.items.map((item) => {
                    const isOpen = openQuestion === item.id;
                    const answerId = `${item.id}-answer`;

                    return (
                      <div key={item.id} className="border-b border-white/10">
                        <button
                          type="button"
                          id={`faq-question-${item.id}`}
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() => toggleQuestion(item.id)}
                          className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505] md:py-6"
                        >
                          <span className="text-base font-medium leading-7 text-white md:text-lg">
                            {item.question}
                          </span>
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-400"
                            aria-hidden="true"
                          >
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </span>
                        </button>

                        <AnimatePresence initial={false} mode="wait">
                          {isOpen && (
                            <motion.div
                              id={answerId}
                              role="region"
                              aria-labelledby={`faq-question-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="max-w-3xl pb-6 pr-12 text-sm leading-7 text-zinc-400 md:text-base md:leading-8">
                                <p>{item.answer}</p>
                                {item.links && item.links.length > 0 ? (
                                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                    {item.links.map((link) => (
                                      <Link
                                        key={link.href}
                                        href={link.href}
                                        className="text-sm font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                                      >
                                        {link.label}
                                      </Link>
                                    ))}
                                  </div>
                                ) : null}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
