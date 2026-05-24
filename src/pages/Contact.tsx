import React, { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import Footer from "./Footer";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Contact: React.FC = () => {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        location: "",
        phone: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Construct WhatsApp message formatting
        const text = `*New Contact Request*
---------------------------
*Name:* ${formData.firstName} ${formData.lastName}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Address:* ${formData.address}
*City/Location:* ${formData.location}
*Message:* ${formData.message}`;

        const whatsappNumber = "917823862225";
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 overflow-hidden">
            {/* Top Gradient Banner */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-purple-600 via-purple-500 to-yellow-500 py-16 text-center text-white shadow-inner"
            >
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight drop-shadow-md">{t('contact.header.title')}</h1>
                <p className="mt-2 text-white/90 text-sm md:text-base font-medium">
                    {t('nav.home')} <span className="mx-2">➜</span> {t('contact.header.title')}
                </p>
            </motion.div>

            {/* Contact Section */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Content */}
                    <motion.div 
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="p-6 md:p-10 bg-white rounded-3xl shadow-lg border border-gray-100"
                    >
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
                            {t("contact.info.title")}
                        </h2>
                        <p className="text-gray-600 text-base mb-8 leading-relaxed">
                            {t("contact.info.description")}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                            {/* Address */}
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">{t("contact.info.address1_label")}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Pimpalgaon Baswant, Nashik, Maharashtra 422209
                                    </p>
                                </div>
                            </div>

                            {/* Another Address */}
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">{t("contact.info.address2_label")}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Pimpalgaon Baswant Area, Maharashtra, India
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">{t("contact.info.email_label")}</h3>
                                    <p className="text-gray-600 text-sm break-all font-medium">{t("contact.emailValue") || "pmpaintersservices@gmail.com"}</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">{t("contact.info.phone_label")}</h3>
                                    <p className="text-gray-600 text-sm font-semibold">+91 7823862225</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white shadow-xl rounded-3xl p-8 sm:p-10 border border-gray-100"
                    >
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col">
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.firstName")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                    required
                                />
                            </div>
                            <div className="flex flex-col">
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.lastName")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                />
                            </div>
                            <div className="flex flex-col md:col-span-2">
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.email")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                    required
                                />
                            </div>
                            <div className="flex flex-col md:col-span-2">
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.address")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                />
                            </div>
                            <div className="flex flex-col">
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.location")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                />
                            </div>
                            <div className="flex flex-col">
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.phone")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium"
                                    required
                                />
                            </div>
                            <div className="flex flex-col md:col-span-2">
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder={t("contact.form.message")}
                                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all text-gray-800 font-medium resize-none"
                                    rows={4}
                                    required
                                ></textarea>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02, boxShadow: "0px 8px 20px rgba(168, 85, 247, 0.25)" }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="bg-purple-600 text-white py-4 px-10 rounded-xl font-bold hover:bg-purple-700 transition-all md:col-span-2 cursor-pointer text-center text-lg shadow-md"
                            >
                                {t("contact.form.submit")}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Google Map */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="w-full shadow-inner overflow-hidden border-t border-gray-200"
            >
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.161439091914!2d74.01528691493594!3d20.166766686475754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc96b5ad3a9d1d%3A0xcee63f0588d29c61!2sPimpalgaon%20Baswant%2C%20Maharashtra%20422209!5e0!3m2!1sen!2sin!4v1693301862225!5m2!1sen!2sin"
                    width="100%"
                    height="450"
                    loading="lazy"
                    className="border-0 filter grayscale hover:grayscale-0 transition-all duration-700"
                    allowFullScreen
                    title="Google Maps Location"
                ></iframe>
            </motion.div>

            <Footer />
        </div>
    );
};

export default Contact;