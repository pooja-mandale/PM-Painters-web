import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

const EnquiryNow: React.FC = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    phone: "",
    enquiry: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct the WhatsApp message format
    const text = `*New Enquiry Request*
---------------------------
*Name:* ${formData.firstName} ${formData.lastName}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Address:* ${formData.address}
*City:* ${formData.city}
*Enquiry Details:* ${formData.enquiry}`;

    const whatsappNumber = "917823862225";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-purple-600 via-purple-500 to-purple-700 flex items-center py-16 md:py-24">
      {/* Yellow diagonal background */}
      <div
        className="absolute inset-y-0 left-0 bg-yellow-400"
        style={{
          width: "50vw",
          minWidth: "320px",
          clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)",
        }}
      />

      <div className="relative z-20 w-full flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 md:px-12 gap-12 max-w-7xl mx-auto">
        {/* Contact information card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-2xl w-full max-w-[700px] lg:w-[45%] rounded-l-xl overflow-hidden"
          style={{
            clipPath: "polygon(0 0, 95% 0, 85% 100%, 0% 100%)",
          }}
        >
          <div className="px-6 sm:px-10 py-10 sm:py-12 pr-14 sm:pr-20">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              {t("enquiry.easyFindUsTitle")}
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-sm">
              {t("enquiry.easyFindUsDescription")}
            </p>

            {/* Address */}
            <div className="flex items-start gap-4 mb-8">
              <div className="h-12 w-12 rounded-full bg-purple-600 text-white grid place-items-center flex-shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="uppercase text-purple-600 font-bold text-sm mb-1">
                  {t("enquiry.addressLabel")}
                </p>
                <p className="text-gray-800">Pimpalgaon Baswant, Nashik, Maharashtra 422209</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 mb-8">
              <div className="h-12 w-12 rounded-full bg-purple-600 text-white grid place-items-center flex-shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="uppercase text-purple-600 font-bold text-sm mb-1">
                  {t("enquiry.phoneLabel")}
                </p>
                <p className="text-gray-800">+91 7823862225</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-purple-600 text-white grid place-items-center flex-shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <p className="uppercase text-purple-600 font-bold text-sm mb-1">
                  {t("enquiry.emailLabel") || t("contact.emailLabel") || "Email"}
                </p>
                <p className="text-gray-800 break-all">
                  {t("contact.emailValue") || "pmpaintersservices@gmail.com"}
                </p>
              </div>
            </div>
          </div>
          <div className="h-2 bg-yellow-400" />
        </motion.div>

        {/* Form section */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-[560px] lg:w-[45%] bg-white/10 backdrop-blur-lg rounded-xl shadow-lg p-8 sm:p-10 border border-white/20"
        >
          <h3 className="text-white text-xl sm:text-2xl font-bold mb-4">
            {t("enquiry.enquiryNow")}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder={t("enquiry.formFirstName")}
              className="w-full h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder={t("enquiry.formLastName")}
                className="h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t("enquiry.formEmail")}
                className="h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                required
              />
            </div>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder={t("enquiry.formAddress")}
              className="w-full h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder={t("enquiry.formCity")}
                className="h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t("enquiry.formPhone")}
                className="h-12 px-4 bg-white text-gray-900 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                required
              />
            </div>
            <textarea
              name="enquiry"
              value={formData.enquiry}
              onChange={handleChange}
              placeholder={t("enquiry.formEnquiry")}
              className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-200 rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#facc15", color: "#000000" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="h-12 px-8 rounded-full bg-black text-white font-bold shadow-lg transition-all cursor-pointer"
            >
              {t("enquiry.submitButton")}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default EnquiryNow;
