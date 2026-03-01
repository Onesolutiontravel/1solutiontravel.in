import React from 'react';
import { Link } from 'react-router-dom';
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';
import { FAQ_DATA } from '@/constants/mockPackages';

const FAQ = ({ faqs = FAQ_DATA, title, description, className = '' }) => {
   return (
      <section className={`container mx-auto px-4 py-16 md:py-24 ${className}`}>
         <div className='max-w-4xl mx-auto'>
            {/* Header */}
            <div className='text-center mb-12 md:mb-16'>
               <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                  {title || 'Frequently Asked Questions'}
               </h2>
               <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
                  {description || 'Find answers to common questions about our travel services and booking process'}
               </p>
            </div>

            {/* FAQ Accordion */}
            <div className='rounded-2xl bg-gradient-to-br '>
               <Accordion type='single' collapsible className='w-full space-y-4'>
                  {faqs.map((faq, index) => (
                     <AccordionItem
                        key={faq.id || `faq-${index}`}
                        value={faq.id || `item-${index}`}
                        className='border-none bg-white dark:bg-neutral-900 rounded-lg px-6 shadow-sm hover:shadow-md hover:shadow-green-500/20 transition-shadow'
                     >
                        <AccordionTrigger className='text-left hover:no-underline py-5'>
                           <span className='font-semibold text-base md:text-lg pr-4'>
                              {faq.question}
                           </span>
                        </AccordionTrigger>
                        <AccordionContent className='text-muted-foreground leading-relaxed pb-5 text-base'>
                           {faq.answer}
                        </AccordionContent>
                     </AccordionItem>
                  ))}
               </Accordion>
            </div>

            {/* CTA */}
            <div className='mt-12 text-center'>
               <p className='text-foreground mb-6 text-lg md:text-xl font-medium'>
                  Still have questions?
               </p>
               <div className='flex justify-center'>
                  <Link
                     to='/contact-us'
                     className='glass-premium-light dark:glass-premium px-8 md:px-10 py-3 md:py-4 rounded-xl text-white text-base md:text-lg font-semibold shadow-xl transition-all hover:scale-105 hover:shadow-2xl'
                  >
                     <HelpCircle className='w-5 h-5 md:w-6 md:h-6 inline-block mr-2' />
                     Contact Us
                  </Link>
               </div>
            </div>
         </div>
      </section>
   );
};

export default FAQ;
