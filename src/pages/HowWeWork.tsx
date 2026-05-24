import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HowWeWork: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const steps = (t("howWeWork.steps", { returnObjects: true }) as Array<{
        title: string;
        description: string;
    }>) ?? [];


    const handleClick = () => {
        navigate("/services"); // ✅ lowercase navigate is the function
    };
    return (
        <section className="w-full min-h-screen bg-gradient-to-r from-[#7b2ff7] to-[#fdd835] overflow-hidden flex items-center">
            <div className="mx-auto max-w-[1320px] px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-10 lg:gap-14 w-full">
                {/* LEFT: shows only 4 at once; scroll for more */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="
            h-[560px] overflow-y-auto pr-4
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-thumb]:bg-[#5be0df] [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-track]:bg-transparent
          "
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {steps.map((s, i) => (
                            <motion.article
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                key={i}
                                className="
                  group rounded-2xl bg-white px-8 py-10
                  shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(0,0,0,0.12)]
                  hover:bg-[#e8b807]
                "
                            >
                                <div className="text-3xl font-extrabold mb-3 group-hover:text-black transition-colors">
                                    {i + 1}
                                </div>
                                <h3 className="text-[22px] font-semibold leading-snug text-gray-900 group-hover:text-black transition-colors">
                                    {s.title}
                                </h3>
                                <p className="mt-4 text-[15px] leading-7 text-gray-500 group-hover:text-black/85 transition-colors">
                                    {s.description}
                                </p>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>

                {/* RIGHT: title, copy, button */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col justify-center pl-0 lg:pl-6"
                >
                    <h2 className="text-white text-3xl lg:text-[40px] font-extrabold leading-tight">
                        {t("howWeWork.title")}
                    </h2>

                    <p className="mt-4 text-white/90 text-base leading-relaxed max-w-[520px]">
                        {t("howWeWork.description")}
                    </p>

                    <button
                        onClick={handleClick}
                        className="
    mt-6 inline-flex items-center justify-center gap-2
    bg-white text-black font-semibold
    w-40 px-4 py-2 rounded-full
    shadow-[0_6px_12px_rgba(0,0,0,0.12)]
    transition hover:bg-[#ffd54f] text-sm
  "
                    >
                        {t("howWeWork.exploreButton")}
                        <span className="text-base">➜</span>
                    </button>



                </motion.div>
            </div>
        </section>
    );
};

export default HowWeWork;
