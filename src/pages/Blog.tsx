
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import Footer from "./Footer";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Blog: React.FC = () => {
    const { t } = useTranslation();

    const blogPosts = [
        {
            imgSrc: "https://live.theclassictemplates.com/painting-company-pro/wp-content/uploads/sites/49/2024/11/blog3.png",
            categoryKey: "blog.posts.common.uncategorized",
            titleKey: "blog.posts.post1.title",
            author: "classic_demo_admin",
            date: "Nov 5, 2024",
            excerptKey: "blog.posts.post1.excerpt",
        },
        {
            imgSrc: "https://live.theclassictemplates.com/painting-company-pro/wp-content/uploads/sites/49/2024/11/blog2.png",
            categoryKey: "blog.posts.common.uncategorized",
            titleKey: "blog.posts.post2.title",
            author: "classic_demo_admin",
            date: "Oct 20, 2024",
            excerptKey: "blog.posts.post2.excerpt",
        },
        {
            imgSrc: "https://live.theclassictemplates.com/painting-company-pro/wp-content/uploads/sites/49/2024/11/img1.png",
            categoryKey: "blog.posts.common.uncategorized",
            titleKey: "blog.posts.post3.title",
            author: "classic_demo_admin",
            date: "Oct 15, 2024",
            excerptKey: "blog.posts.post3.excerpt",
        },
    ];

    return (
        <div className="bg-gray-50 min-h-screen overflow-hidden">
            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-purple-600 via-purple-500 to-yellow-500 py-16 text-center text-white shadow-inner"
            >
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md">{t('blog.header.title')}</h1>
                <p className="text-white/95 mt-2 text-sm md:text-base font-medium">
                    {t('nav.home')} <span className="mx-2">➜</span> {t('blog.header.title')}
                </p>
            </motion.div>

            <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12 w-full">
                {/* Left Column - Blog Posts */}
                <div className="lg:col-span-2 space-y-12">
                    {blogPosts.map((post, index) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            key={index} 
                            className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative overflow-hidden rounded-2xl group">
                                <img
                                    src={post.imgSrc}
                                    alt={t(post.titleKey)}
                                    className="w-full h-80 object-cover transition-transform duration-700 ease-in-out transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-purple-500 opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                            </div>

                            <span className="inline-block bg-purple-600 text-white px-4 py-1.5 mt-6 rounded-full text-xs font-semibold uppercase tracking-wider">
                                {t(post.categoryKey)}
                            </span>
                            <h2 className="text-xl font-bold text-gray-900 mt-3 leading-snug hover:text-purple-600 transition-colors duration-300">
                                {t(post.titleKey)}
                            </h2>
                            <p className="text-gray-500 text-sm mt-2 flex items-center gap-2">
                                <span className="font-semibold">{t('blog.posts.common.by')} {post.author}</span>
                                <span>•</span>
                                <span>{t('blog.posts.common.on')} {post.date}</span>
                            </p>
                            <hr className="my-6 border-gray-100" />
                            <p className="text-gray-650 text-sm leading-relaxed mb-6">{t(post.excerptKey)}</p>
                            <motion.button 
                                whileHover={{ scale: 1.03, boxShadow: "0px 6px 15px rgba(168, 85, 247, 0.25)" }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm cursor-pointer shadow-sm"
                            >
                                {t('blog.posts.common.continueReading')} <FaArrowRight />
                            </motion.button>
                        </motion.div>
                    ))}
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-8">
                    {/* Search */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white shadow-md border border-gray-100 rounded-3xl p-6"
                    >
                        <h3 className="font-bold text-gray-800 text-lg mb-4">{t('blog.sidebar.search.title')}</h3>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder={t('blog.sidebar.search.placeholder')}
                                className="border border-gray-200 bg-gray-50 px-4 py-2.5 rounded-full flex-grow text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                            />
                            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer shadow-sm">{t('blog.sidebar.search.button')}</button>
                        </div>
                    </motion.div>

                    {/* Recent Posts */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-white shadow-md border border-gray-100 rounded-3xl p-6"
                    >
                        <h3 className="font-bold text-purple-700 mb-4 text-xl">{t('blog.sidebar.recentPosts.title')}</h3>
                        <ul className="space-y-3">
                            {blogPosts.map((post, index) => (
                                <li key={index} className="text-gray-700 hover:text-purple-600 transition-colors text-sm font-semibold cursor-pointer pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                                    {t(post.titleKey)}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Recent Comments */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white shadow-md border border-gray-100 rounded-3xl p-6"
                    >
                        <h3 className="font-bold text-purple-700 mb-4 text-xl">{t('blog.sidebar.recentComments.title')}</h3>
                        <p className="text-gray-500 text-sm font-medium">{t('blog.sidebar.recentComments.none')}</p>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Blog;