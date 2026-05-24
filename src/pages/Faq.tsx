import React, { useState } from "react";
import { Plus, X } from "lucide-react"; // X instead of Minus to match screenshot
import Footer from "./Footer";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Faq: React.FC = () => {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Using translations for faqs
    const faqsData = t("faqs", { returnObjects: true });
    const faqs = (Array.isArray(faqsData) ? faqsData : []) as {
        question: string;
        answer: string;
    }[];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 overflow-hidden">
            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-purple-600 via-purple-500 to-yellow-500 py-16 text-center text-white shadow-inner"
            >
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-2 drop-shadow-md">
                    {t("faqTitle")}
                </h2>
                <p className="text-white/90 text-sm md:text-base font-medium">
                    {t("breadcrumb.home")} ➜ {t("breadcrumb.faqs")}
                </p>
            </motion.div>

            {/* FAQ Container */}
            <div className="w-11/12 md:w-3/4 mx-auto -mt-8 mb-16 z-10">
                <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-gray-100">
                    {faqs.map((faq, index) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index} 
                            className="mb-4 overflow-hidden rounded-2xl border border-gray-100 shadow-sm"
                        >
                            {/* Question */}
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center bg-yellow-400 hover:bg-yellow-500 transition-colors px-6 py-5 font-bold text-gray-900 cursor-pointer"
                            >
                                <span className="text-lg text-left">{faq.question}</span>
                                <span className="bg-purple-600 text-white rounded-full p-1.5 shadow-sm transition-transform duration-300">
                                    {openIndex === index ? <X size={18} /> : <Plus size={18} />}
                                </span>
                            </button>

                            {/* Answer */}
                            {openIndex === index && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full bg-purple-50 text-gray-700 px-6 py-5 leading-relaxed text-[15px] border-t border-purple-100"
                                >
                                    {faq.answer}
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Faq;
