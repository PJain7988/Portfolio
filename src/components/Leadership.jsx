import React from 'react';
import { motion } from 'framer-motion';
import { Users, Crown, Presentation, Sparkles } from 'lucide-react';

const leadershipRoles = [
  {
    role: 'Head, DSA Community',
    org: 'CodeForge Club',
    icon: <Crown size={22} className="text-amber-400" />,
    accent: 'bg-amber-500/10 border-amber-500/20',
    points: [
      'Lead peer-learning initiatives across the community to strengthen core DSA fundamentals.',
      'Organize structured DSA practice sessions and mock coding drills.',
      'Support members in problem-solving strategies and competitive programming growth.',
    ],
  },
  {
    role: 'Project Leader',
    org: 'Pulse',
    icon: <Users size={22} className="text-cyan-400" />,
    accent: 'bg-cyan-500/10 border-cyan-500/20',
    points: [
      'Led a 4-member engineering team end to end from planning through delivery.',
      'Defined product requirements, prioritized backlog items, and assigned tasks clearly.',
      'Tracked development milestones and coordinated reviews to keep shipping on schedule.',
    ],
  },
  {
    role: 'Technical Mentor',
    org: 'DSA & Competitive Programming',
    icon: <Presentation size={22} className="text-emerald-400" />,
    accent: 'bg-emerald-500/10 border-emerald-500/20',
    points: [
      'Delivered 10+ live interactive DSA sessions to 20+ peers.',
      'Explained recursion, dynamic programming, trees, and graphs with step-by-step walkthroughs.',
      'Guided learners through debugging, complexity analysis, and contest approaches.',
    ],
  },
];

const Leadership = () => {
  return (
    <section id="leadership" className="py-20 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-3">
            <Sparkles size={16} />
            <span>Community & Team Leadership</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Leadership & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-cyan-400 to-blue-400">Mentorship</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {leadershipRoles.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-zinc-900/90 border border-zinc-800 hover:border-blue-500/40 p-6 rounded-3xl shadow-lg backdrop-blur-xl transition-all duration-300 flex flex-col"
            >
              <div className={`w-12 h-12 rounded-2xl border ${item.accent} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                {item.role}
              </h3>
              <p className="text-cyan-400 text-xs font-mono uppercase tracking-wider mb-4">
                {item.org}
              </p>

              <ul className="space-y-2.5 mt-auto">
                {item.points.map((point, i) => (
                  <li key={i} className="text-zinc-400 text-sm flex items-start leading-relaxed">
                    <span className="mr-2 text-blue-400 font-bold">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
