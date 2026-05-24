import React, { useState, useEffect } from "react";
import { FileText, Award, Users, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

interface StatCardProps {
  icon: React.ReactNode;
  number: number;
  label: string;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  number,
  label,
  className = "",
}) => {
  return (
    <div
      className={`group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center 
        transition-all duration-300 transform hover:scale-105 
        hover:bg-white hover:text-blue-600 ${className}`}
    >
      <div className="flex justify-center mb-3 text-white text-3xl transition-colors duration-300 group-hover:text-purple-600">
        {icon}
      </div>
      <div className="text-4xl font-bold text-white mb-1 transition-colors duration-300 group-hover:text-purple-600">
        {number}
      </div>
      <div className="text-white/90 text-sm md:text-base font-medium transition-colors duration-300 group-hover:text-purple-600">
        {label}
      </div>
    </div>
  );
};

const About: React.FC = () => {
  const { t } = useTranslation();

  const [stats, setStats] = useState({
    happyCustomers: 0,
    awardWinner: 0,
    teamMember: 0,
    yearsExperience: 0,
  });

  const [targets] = useState({
    happyCustomers: Math.floor(Math.random() * 1000) + 100, // 100–1099
    awardWinner: Math.floor(Math.random() * 50) + 1,        // 1–50
    teamMember: Math.floor(Math.random() * 500) + 50,       // 50–550
    yearsExperience: Math.floor(Math.random() * 20) + 1,    // 1–20
  });

 useEffect(() => {
  const duration = 60000; // 1 minute
  const intervalTime = 50; // update every 50ms
  const steps = duration / intervalTime;

  // Helper function to animate one stat
  const animateStat = (
    key: keyof typeof targets,
    targetValue: number
  ) => {
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setStats((prev) => ({
        ...prev,
        [key]: Math.min(
          Math.floor((targetValue / steps) * currentStep),
          targetValue
        ),
      }));

      if (currentStep >= steps) clearInterval(interval);
    }, intervalTime);
  };

  // Animate all four independently
  animateStat("happyCustomers", targets.happyCustomers);
  animateStat("awardWinner", targets.awardWinner);
  animateStat("teamMember", targets.teamMember);
  animateStat("yearsExperience", targets.yearsExperience);
}, [targets]);


  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden flex items-center">
      <div className="container mx-auto px-4 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* About Me Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                {t("about.title")}
              </h1>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                {t("about.description")}
              </p>
            </div>

            {/* Blockquote */}
            <div className="border-l-4 border-purple-500 pl-6 py-4 bg-purple-50/30 rounded-r-lg shadow-sm">
              <p className="text-gray-800 italic text-base leading-relaxed font-medium">
                {t("about.quote")}
              </p>
            </div>

            {/* Read More Link */}
            <div>
              <button 
                onClick={() => window.location.href = "/services"}
                className="group flex items-center text-purple-700 font-bold text-lg hover:text-purple-800 transition-colors duration-300 cursor-pointer"
              >
                {t("about.readMore")}
                <svg
                  className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>

            {/* Developed & Designed credit */}
            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm font-semibold text-purple-600 uppercase tracking-wider">
                {t("about.developedBy")}
              </p>
            </div>
          </motion.div>

          {/* Statistics Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 rounded-3xl p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-6">
                <StatCard
                  icon={<FileText size={48} />}
                  number={stats.happyCustomers}
                  label={t("about.stats.happyCustomers")}
                />
                <StatCard
                  icon={<Award size={48} />}
                  number={stats.awardWinner}
                  label={t("about.stats.awardWinner")}
                />
                <StatCard
                  icon={<Users size={48} />}
                  number={stats.teamMember}
                  label={t("about.stats.teamMember")}
                />
                <StatCard
                  icon={<Calendar size={48} />}
                  number={stats.yearsExperience}
                  label={t("about.stats.yearsExperience")}
                />
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-300/30 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-400/20 rounded-full blur-xl"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
