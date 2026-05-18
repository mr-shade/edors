import React from "react";
import "../../app/animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";
import { motion } from "framer-motion";

const Testimonials = () => {
    const testimonialsList = [
        {
            quote: "edors completely transformed our acquisition funnel. Our customer acquisition cost (CAC) dropped by 42% in just two months while scaling spend.",
            author: "Sarah Chen",
            role: "VP of Marketing, Apex SaaS"
        },
        {
            quote: "The technical engineering capabilities of edors set them light years ahead of traditional agencies. They built a custom, high-converting funnel that handles millions.",
            author: "Michael Sterling",
            role: "CEO, Odyssey VR"
        },
        {
            quote: "Data-driven, precise, and highly responsive. edors is the growth partner every modern startup wishes they had from day one.",
            author: "Elena Rostova",
            role: "Founder, Aethera"
        }
    ];

    return (
        <section
            className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#080415] bg-cover bg-center pt-16 pb-36 md:pt-20 md:pb-44 lg:pt-20 lg:pb-56"
            id="testimonials"
        >
            <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
                <AnimatedTitle
                    text={"WHAT CLIENTS SAY."}
                    className={
                        "mb-16 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-20 md:text-[60px] lg:text-[80px]"
                    }
                    wordSpace={"mr-[14px]"}
                    charSpace={"mr-[0.001em]"}
                />

                <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3 lg:max-w-[1200px]">
                    {testimonialsList.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <div className="mb-8">
                                <span className="text-[60px] font-serif leading-[0px] text-[#E600FF] block h-4">“</span>
                                <AnimatedBody
                                    text={item.quote}
                                    className="text-[16px] font-medium leading-relaxed italic text-[#e4ded7]/80 md:text-[18px]"
                                />
                            </div>
                            <div className="mt-4 border-t border-white/10 pt-4">
                                <h4 className="text-[18px] font-bold text-[#e4ded7]">
                                    {item.author}
                                </h4>
                                <p className="text-[14px] font-medium text-[#e4ded7]/50 mt-1">
                                    {item.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
