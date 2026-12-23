import React from 'react';
import ReviewCard from './ReviewCard';
import { motion } from 'framer-motion';
import { MessageSquareQuote } from 'lucide-react';

const reviews = [
  {
    content:
      'Priya has shown incredible growth in Data Structures and Algorithms. Her consistency in problem solving and dedication to clean engineering is commendable.',
    name: 'Pankaj Bajaj',
    imgSrc: '/images/pankaj-bajaj.jpeg',
    company: 'Geeta Technical Hub',
    rating: 5,
  },
  {
    content:
      'Priya Jain is one of our most active students, constantly learning and building. Her full-stack engineering skills set a high standard for her peers.',
    name: 'Geeta Technical Hub',
    imgSrc: '/images/GTH.jpeg',
    company: 'Geeta University',
    rating: 5,
  },
  {
    content:
      'During her internship, Priya displayed strong technical and analytical skills in algorithm design, debugging, and software architecture.',
    name: 'Technical Mentorship',
    imgSrc: '/images/GU.jpeg',
    company: 'Coding Blocks',
    rating: 5,
  },
  {
    content:
      'Her discipline and determination to keep mastering Data Structures and Full-Stack Engineering makes her a standout candidate for SDE roles.',
    name: 'Academic Review',
    imgSrc: '/images/aakash.jpeg',
    company: 'Geeta University',
    rating: 5,
  },
];

const Review = () => {
  return (
    <section id="reviews" className="py-20 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquareQuote size={14} />
            <span>Endorsements</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-3">
            Mentors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Endorsements</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            Feedback from faculty, mentors, and technical communities.
          </p>
        </motion.div>

        {/* Clean Scannable Static Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map(({ content, name, imgSrc, company, rating }, key) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: key * 0.08 }}
            >
              <ReviewCard
                name={name}
                imgSrc={imgSrc}
                company={company}
                content={content}
                rating={rating}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Review;
