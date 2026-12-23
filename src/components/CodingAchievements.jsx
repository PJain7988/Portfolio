import React, { useState, useEffect } from "react";
import { ArrowUpRight, Award, Code2, Trophy, Flame, Star, CheckCircle2, RefreshCw, Terminal, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CodingAchievements() {
  const [activeTab, setActiveTab] = useState("all");
  const [isSyncing, setIsSyncing] = useState(false);

  // Fast Instant Initial State (Verified from live profiles)
  const [liveStats, setLiveStats] = useState({
    codeforces: {
      rating: 1396,
      rank: "Pupil",
      maxRating: 1460,
      maxRank: "Specialist",
      solved: "97+ Solved"
    },
    leetcode: {
      rating: 1551,
      maxRating: 1723,
      rank: "Top 32.8% Globally",
      solved: "1198+ Solved"
    },
    codechef: {
      rating: 1396,
      maxRating: 1479,
      dsaRating: 1691,
      rank: "2★ Peak",
      solved: "1015+ Solved"
    }
  });

  const capitalize = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

  // Fast Non-Blocking Background API Fetch
  const fetchLiveCodingStats = async () => {
    setIsSyncing(true);
    try {
      // Non-blocking fetch Codeforces user info (current & max rating/rank)
      const cfRes = await fetch("https://codeforces.com/api/user.info?handles=Jain_Priya");
      if (cfRes.ok) {
        const cfData = await cfRes.json();
        if (cfData.status === "OK" && cfData.result.length > 0) {
          const user = cfData.result[0];
          setLiveStats((prev) => ({
            ...prev,
            codeforces: {
              ...prev.codeforces,
              rating: user.rating || prev.codeforces.rating,
              rank: user.rank ? capitalize(user.rank) : prev.codeforces.rank,
              maxRating: user.maxRating || prev.codeforces.maxRating,
              maxRank: user.maxRank ? capitalize(user.maxRank) : prev.codeforces.maxRank
            }
          }));
        }
      }

      // Non-blocking fetch Codeforces unique solved problems
      const cfStatusRes = await fetch("https://codeforces.com/api/user.status?handle=Jain_Priya");
      if (cfStatusRes.ok) {
        const cfStatusData = await cfStatusRes.json();
        if (cfStatusData.status === "OK" && Array.isArray(cfStatusData.result)) {
          const uniqueSolved = new Set();
          for (const sub of cfStatusData.result) {
            if (sub.verdict === "OK" && sub.problem) {
              uniqueSolved.add(`${sub.problem.contestId}-${sub.problem.index}-${sub.problem.name}`);
            }
          }
          if (uniqueSolved.size > 0) {
            setLiveStats((prev) => ({
              ...prev,
              codeforces: {
                ...prev.codeforces,
                solved: `${uniqueSolved.size}+ Solved`
              }
            }));
          }
        }
      }

      // Non-blocking fetch LeetCode API
      const lcRes = await fetch("https://leetcode-stats-api.herokuapp.com/Student_GU");
      if (lcRes.ok) {
        const lcData = await lcRes.json();
        if (lcData.status === "success" && lcData.totalSolved) {
          setLiveStats((prev) => ({
            ...prev,
            leetcode: {
              ...prev.leetcode,
              solved: `${lcData.totalSolved}+ Solved`
            }
          }));
        }
      }
    } catch (err) {
      // Silent catch to preserve verified initial state
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchLiveCodingStats();
  }, []);

  // Distinct branded logo header renderer for each platform
  const renderPlatformHeader = (item) => {
    if (item.id === "codeforces") {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-9 bg-[#F5B041] rounded-sm shadow-md"></span>
            <span className="w-4 h-12 bg-[#3498DB] rounded-sm shadow-md"></span>
            <span className="w-4 h-7 bg-[#E74C3C] rounded-sm shadow-md"></span>
          </div>
          <span className="text-white font-extrabold text-2xl tracking-wider uppercase font-mono">
            CODE<span className="text-blue-400">FORCES</span>
          </span>
          <span className="text-xs text-cyan-400 font-mono mt-1">
            @Jain_Priya • Max {item.maxRating} ({liveStats.codeforces.maxRank})
          </span>
        </div>
      );
    }

    if (item.id === "codechef") {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-3 shadow-inner">
            <span className="text-amber-400 text-3xl font-black">👨‍🍳</span>
          </div>
          <span className="text-white font-extrabold text-2xl tracking-wider uppercase font-mono">
            CODE<span className="text-amber-400">CHEF</span>
          </span>
          <span className="text-xs text-amber-400 font-mono mt-1">
            @priya_jain_01 • Max {item.maxRating} (2★ Peak)
          </span>
        </div>
      );
    }

    if (item.id === "leetcode") {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center mb-3 shadow-inner">
            <span className="text-yellow-400 text-3xl font-black">⚡</span>
          </div>
          <span className="text-white font-extrabold text-2xl tracking-wider uppercase font-mono">
            LEET<span className="text-yellow-400">CODE</span>
          </span>
          <span className="text-xs text-yellow-400 font-mono mt-1">
            @Student_GU • Max {item.maxRating} • {item.solved}
          </span>
        </div>
      );
    }

    if (item.id === "aws-apac") {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center mb-3 shadow-inner">
            <Award size={28} className="text-orange-400" />
          </div>
          <span className="text-white font-extrabold text-2xl tracking-wider uppercase font-mono">
            AWS <span className="text-orange-400">APAC</span>
          </span>
          <span className="text-xs text-orange-400 font-mono mt-1">Solutions Architecture</span>
        </div>
      );
    }

    return (
      <img
        src={item.logo}
        alt={item.name}
        loading="lazy"
        className="max-h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
      />
    );
  };

  const platforms = [
    {
      id: "codeforces",
      type: "cp",
      name: "Codeforces",
      handle: "Jain_Priya",
      rank: `${liveStats.codeforces.maxRank} • ${liveStats.codeforces.maxRating}`,
      rating: liveStats.codeforces.rating,
      maxRating: liveStats.codeforces.maxRating,
      solved: liveStats.codeforces.solved,
      badgeColor: "from-cyan-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-cyan-500/40 hover:border-cyan-400",
      tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      accentBg: "bg-cyan-400",
      verifyLink: "https://codeforces.com/profile/Jain_Priya",
      description: `Official Codeforces Profile for Jain_Priya. Highest Rating: ${liveStats.codeforces.maxRating} (${liveStats.codeforces.maxRank}) | Current: ${liveStats.codeforces.rating} (${liveStats.codeforces.rank}).`,
      tags: [
        `Max: ${liveStats.codeforces.maxRating} (${liveStats.codeforces.maxRank})`,
        `Current: ${liveStats.codeforces.rating} (${liveStats.codeforces.rank})`,
        liveStats.codeforces.solved,
        "Handle: Jain_Priya"
      ]
    },
    {
      id: "codechef",
      type: "cp",
      name: "CodeChef",
      handle: "priya_jain_01",
      rank: `${liveStats.codechef.rank} • ${liveStats.codechef.maxRating}`,
      rating: liveStats.codechef.rating,
      maxRating: liveStats.codechef.maxRating,
      solved: liveStats.codechef.solved,
      badgeColor: "from-amber-600/20 via-amber-500/10 to-transparent",
      borderColor: "border-amber-500/40 hover:border-amber-500",
      tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      accentBg: "bg-amber-500",
      verifyLink: "https://www.codechef.com/users/priya_jain_01",
      description: `Official CodeChef Profile for priya_jain_01. Highest Rating: ${liveStats.codechef.maxRating} (2★) | Current: ${liveStats.codechef.rating} | DSA Max: ${liveStats.codechef.dsaRating} • ${liveStats.codechef.solved}.`,
      tags: [
        `Max: ${liveStats.codechef.maxRating} (2★)`,
        `Current: ${liveStats.codechef.rating}`,
        `DSA Max: ${liveStats.codechef.dsaRating}`,
        liveStats.codechef.solved
      ]
    },
    {
      id: "leetcode",
      type: "cp",
      name: "LeetCode",
      handle: "Student_GU",
      rank: `Max • ${liveStats.leetcode.maxRating}`,
      rating: liveStats.leetcode.rating,
      maxRating: liveStats.leetcode.maxRating,
      solved: liveStats.leetcode.solved,
      badgeColor: "from-yellow-500/20 via-orange-500/10 to-transparent",
      borderColor: "border-yellow-500/40 hover:border-yellow-500",
      tagColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      accentBg: "bg-yellow-500",
      verifyLink: "https://leetcode.com/u/Student_GU/",
      description: `Official LeetCode Profile for Student_GU. ${liveStats.leetcode.solved} DSA problems (366 Easy, 632 Med, 200 Hard). Highest Rating: ${liveStats.leetcode.maxRating} | Current: ${liveStats.leetcode.rating}.`,
      tags: [
        liveStats.leetcode.solved,
        `Max Rating: ${liveStats.leetcode.maxRating}`,
        `Current: ${liveStats.leetcode.rating}`,
        liveStats.leetcode.rank
      ]
    },
    {
      id: "gfg",
      type: "cp",
      name: "GeeksforGeeks",
      handle: "user_96fineo2gqw",
      rank: "Active Solver",
      rating: 240,
      maxRating: 240,
      solved: "86+ Solved",
      badgeColor: "from-emerald-500/20 via-teal-500/10 to-transparent",
      borderColor: "border-emerald-500/40 hover:border-emerald-500",
      tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      accentBg: "bg-emerald-500",
      verifyLink: "https://www.geeksforgeeks.org/user/user_96fineo2gqw/",
      logo: "/images/gfg.png",
      description: "86+ Data Structures & Algorithms problems solved with coding score 240+.",
      tags: ["86+ Solved", "Score: 240+", "Data Structures"]
    },
    {
      id: "hackerrank",
      type: "cp",
      name: "HackerRank",
      handle: "2301301053_priya",
      rank: "5★ Gold Badge",
      rating: "5 Star",
      maxRating: "5 Star",
      solved: "C++ Gold Badge",
      badgeColor: "from-green-500/20 via-emerald-500/10 to-transparent",
      borderColor: "border-green-500/40 hover:border-green-500",
      tagColor: "bg-green-500/10 text-green-400 border-green-500/20",
      accentBg: "bg-green-500",
      verifyLink: "https://www.hackerrank.com/profile/2301301053_priya",
      logo: "/images/HackerRank.png",
      description: "5 Star Gold Badge in C++ Problem Solving & Verified Skill Certifications.",
      tags: ["5★ C++ Badge", "Verified Certification", "Algorithm Design"]
    },
    {
      id: "gemini",
      type: "cert",
      name: "Google Gemini Certified Student",
      handle: "Google for Education",
      rank: "Generative AI",
      rating: "Certified",
      maxRating: "Certified",
      solved: "GenAI & Prompting",
      badgeColor: "from-blue-500/20 via-cyan-500/10 to-transparent",
      borderColor: "border-blue-500/40 hover:border-blue-500",
      tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      accentBg: "bg-blue-500",
      verifyLink: "https://edu.google.accredible.com/ecefd81d-55c7-4dae-9729-9151b9929774",
      logo: "/images/google_gemini.png",
      description: "Official Google for Education certification in Generative AI technology & applications.",
      tags: ["Google Certified", "Generative AI", "AI Prompting"]
    },
    {
      id: "100days",
      type: "cert",
      name: "#100DaysOfCode Challenge",
      handle: "PJain7988/100_Day_challenge",
      rank: "Consistent Solver",
      rating: "100 Days",
      maxRating: "Completed",
      solved: "100+ Days Code",
      badgeColor: "from-purple-500/20 via-pink-500/10 to-transparent",
      borderColor: "border-purple-500/40 hover:border-purple-500",
      tagColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      accentBg: "bg-purple-500",
      verifyLink: "https://github.com/PJain7988/100_Day_challenge",
      logo: "/images/100days.png",
      description: "Completed 100 days of consistent coding challenge in DSA and Web Development.",
      tags: ["Consistency", "100 Days Code", "GitHub Milestone"]
    },
    {
      id: "code-carnage",
      type: "cert",
      name: "Code Carnage - Alexa Devs CU",
      handle: "TruScholar Verified",
      rank: "Certificate of Merit",
      rating: "Winner/Merit",
      maxRating: "Top Rank",
      solved: "C++ & DSA",
      badgeColor: "from-cyan-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-cyan-500/40 hover:border-cyan-500",
      tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      accentBg: "bg-cyan-500",
      verifyLink: "https://app.truscholar.io/profile?credId=68a0c67a6d6168fb30f96d48",
      logo: "/images/code-carnage.png",
      description: "Certification in competitive coding hackathon organized by Alexa Developers Community.",
      tags: ["Code Carnage", "TruScholar Verified", "C++ Contest"]
    },
    {
      id: "innovate-nsut",
      type: "cert",
      name: "InnovateNSUT’25 (Avinya’25)",
      handle: "Unstop Verified",
      rank: "National Finalist",
      rating: "NSUT '25",
      maxRating: "NSUT '25",
      solved: "Hackathon Project",
      badgeColor: "from-rose-500/20 via-amber-500/10 to-transparent",
      borderColor: "border-rose-500/40 hover:border-rose-500",
      tagColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      accentBg: "bg-rose-500",
      verifyLink: "https://unstop.com/certificate-preview/0a6e49cd-b26e-4eab-a1fc-a1d083dd74b6?utm_campaign",
      logo: "/images/innovate-nsut.jpg",
      description: "National hackathon participation & project submission at NSUT Delhi.",
      tags: ["NSUT Delhi", "Innovation Hackathon", "Unstop Certificate"]
    },
    {
      id: "flipkart-runway",
      type: "cert",
      name: "Flipkart Runway: Season 5",
      handle: "Flipkart Engineering",
      rank: "Qualified Round 1",
      rating: "Season 5",
      maxRating: "Season 5",
      solved: "DSA & Database",
      badgeColor: "from-indigo-500/20 via-sky-500/10 to-transparent",
      borderColor: "border-indigo-500/40 hover:border-indigo-500",
      tagColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      accentBg: "bg-indigo-500",
      verifyLink: "https://unstop.com/certificate-preview/1ca4d2b7-c47b-47bd-8529-28733ce2a9ca?utm_campaign",
      logo: "/images/flipkart-runway.jpg",
      description: "Participated in Flipkart Runway Season 5 engineering assessment challenge.",
      tags: ["Flipkart Runway", "DSA & SQL", "Engineering Track"]
    },
    {
      id: "aws-apac",
      type: "cert",
      name: "AWS APAC Solutions Architecture",
      handle: "Virtual Experience Program",
      rank: "Architecture Program",
      rating: "Completed",
      maxRating: "Completed",
      solved: "Cloud Architecture",
      badgeColor: "from-orange-500/20 via-amber-500/10 to-transparent",
      borderColor: "border-orange-500/40 hover:border-orange-400",
      tagColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
      accentBg: "bg-orange-400",
      verifyLink: "https://www.linkedin.com/in/priya72062/",
      description: "Completed the AWS APAC Solutions Architecture Virtual Experience Program focusing on scalable, resilient cloud architecture design.",
      tags: ["AWS APAC", "Solutions Architecture", "Cloud Design"]
    }
  ];

  const filteredItems = platforms.filter(
    (item) => activeTab === "all" || item.type === activeTab
  );

  return (
    <section id="achievements" className="py-20 bg-zinc-950 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            <Trophy size={16} className="text-blue-400" />
            <span>Verified Coding Profiles & Certifications</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Coding Profiles & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">Achievements</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg mb-6">
            Distinct profile cards for Codeforces, CodeChef, LeetCode, GeeksforGeeks, HackerRank, and national hackathon certificates.
          </p>

          <button
            onClick={fetchLiveCodingStats}
            disabled={isSyncing}
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 rounded-xl text-zinc-300 hover:text-white text-xs font-semibold transition-all"
          >
            <RefreshCw size={14} className={isSyncing ? "animate-spin text-blue-400" : "text-blue-400"} />
            <span>{isSyncing ? "Syncing API Data..." : "Refresh Live Stats"}</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center p-1.5 bg-zinc-900/90 border border-zinc-800 rounded-2xl backdrop-blur-md">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === "all"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              All Profiles ({platforms.length})
            </button>
            <button
              onClick={() => setActiveTab("cp")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === "cp"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Coding Platforms ({platforms.filter((p) => p.type === "cp").length})
            </button>
            <button
              onClick={() => setActiveTab("cert")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === "cert"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Certifications & Contests ({platforms.filter((p) => p.type === "cert").length})
            </button>
          </div>
        </div>

        {/* Grid Cards */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`group relative bg-zinc-900/80 backdrop-blur-xl border ${item.borderColor} rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 flex flex-col justify-between`}
              >
                {/* Background Gradient Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.badgeColor} opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>

                <div>
                  {/* Top Image / Logo Header */}
                  <div className="relative h-44 w-full bg-zinc-950 overflow-hidden border-b border-zinc-800/80 flex items-center justify-center">
                    {renderPlatformHeader(item)}
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-zinc-950/80 border border-zinc-800 text-zinc-300 backdrop-blur-md flex items-center gap-1.5 z-10">
                      <span className={`w-2 h-2 rounded-full ${item.accentBg}`}></span>
                      {item.rank}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-xl font-extrabold text-white group-hover:text-blue-300 transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-zinc-400 text-xs mb-4 font-mono">
                      @{item.handle}
                    </p>

                    <p className="text-zinc-300 text-sm mb-5 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {/* Tag Pills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`px-2.5 py-1 text-xs font-medium rounded-lg border ${item.tagColor}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Link */}
                <div className="px-6 pb-6 pt-0 relative z-10">
                  <a
                    href={item.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-blue-500 text-zinc-200 hover:text-white font-semibold text-sm transition-all duration-300 group-hover:bg-blue-600 group-hover:border-blue-500 shadow-md"
                  >
                    <span>Verify Profile / Certificate</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
