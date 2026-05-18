import React from "react";
import "../../app/animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";
import { motion } from "framer-motion";
import { SiGoogleads, SiNextdotjs, SiGoogleanalytics, SiGoogle } from "react-icons/si";

const Services = () => {
    const servicesList = [
        {
            icon: <SiGoogleads size={40} className="text-[#FF5B00]" />,
            title: "Performance Marketing",
            description: "High-ROI paid acquisition campaigns across Google, Meta, and LinkedIn designed to scale conversions, not just clicks."
        },
        {
            icon: <SiNextdotjs size={40} className="text-[#E600FF]" />,
            title: "Technical CRO & Web Development",
            description: "We build blazing-fast, custom-engineered landing pages and applications optimized to turn visitors into paying customers."
        },
        {
            icon: <SiGoogle size={40} className="text-[#FF021D]" />,
            title: "SEO & Content Engine",
            description: "Rigorous organic search strategies and content architectures that capture high-intent traffic and compound over time."
        },
        {
            icon: <SiGoogleanalytics size={40} className="text-[#FF9419]" />,
            title: "Growth Strategy & Analytics",
            description: "Deep-dive attribution modeling, custom data pipelines, and conversion funnel optimization to unlock hidden scale."
        }
    ];

    return (
        <section
            className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#080415] bg-cover bg-center pt-16 pb-36 md:pt-20 md:pb-44 lg:pt-20 lg:pb-56"
            id="services"
        >
            <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
                <AnimatedTitle
                    text={"OUR SERVICES."}
                    className={
                        "mb-16 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-20 md:text-[60px] lg:text-[80px]"
                    }
                    wordSpace={"mr-[14px]"}
                    charSpace={"mr-[0.001em]"}
                />

                <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-[1200px]">
                    {servicesList.map((service, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.03]">
                                {service.icon}
                            </div>
                            <h3 className="text-[22px] font-bold text-[#e4ded7] md:text-[24px]">
                                {service.title}
                            </h3>
                            <AnimatedBody
                                text={service.description}
                                className="text-[16px] font-medium leading-relaxed text-[#e4ded7]/70 md:text-[18px]"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
