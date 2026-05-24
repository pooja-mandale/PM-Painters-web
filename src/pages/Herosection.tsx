import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react"; // arrow icon
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/services"); // ✅ lowercase navigate is the function
    };

    return (
        <section
            className="relative w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16 md:py-24 bg-no-repeat bg-cover bg-center overflow-hidden"
            style={{
                backgroundImage:
                    "url('https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/default/layer4.png')",
            }}
        >
            {/* Left Text */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-white max-w-lg md:w-1/2 z-10"
            >
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="uppercase font-bold tracking-wider mb-2 text-xs md:text-sm text-yellow-300"
                >
                    {t("hero.welcome")}
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 drop-shadow-md"
                >
                    {t("hero.title")}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-sm md:text-base leading-relaxed mb-6 text-white/95"
                >
                    {t("hero.description")}
                </motion.p>

                {/* Explore Button with Arrow */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    whileHover={{ scale: 1.05, boxShadow: "0px 10px 25px rgba(234, 179, 8, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleClick}
                    className="flex items-center gap-2 bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition duration-300 cursor-pointer text-sm"
                >
                    {t("hero.exploreButton")}
                    <ArrowRight className="w-5 h-5" />
                </motion.button>
            </motion.div>

            {/* Right Painter Image */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 60 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="mt-12 md:mt-0 md:w-1/2 flex justify-center relative z-10"
            >
                <motion.img
                    src="https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/banner/banner.png"
                    alt="Painter"
                    className="w-72 md:w-96 lg:w-[460px] object-contain drop-shadow-2xl"
                    animate={{
                        y: [0, -12, 0]
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </motion.div>
        </section>
    );
};

export default HeroSection;
