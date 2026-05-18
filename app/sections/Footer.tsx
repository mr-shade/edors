import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedBody from "../animations/AnimatedBody";
import React from "react";

const Footer = () => {
    return (
        <motion.section
            className="w-full bg-[#080415] py-12 md:py-16 lg:py-10"
            initial="initial"
            animate="animate"
        >
            <motion.div className="mx-auto flex w-[90%] flex-col gap-6 items-center justify-between text-center text-[12px] text-[#e4ded7] sm:text-[12px] md:text-[14px] lg:max-w-[1440px] lg:text-[14px] lg:flex-row lg:gap-0">
                <AnimatedBody
                    text={"© EDORS 2026"}
                    className={"m-0 p-0"}
                />

                <Link
                    href="https://payments.cashfree.com/forms/edors"
                    target="_blank"
                    className="rounded-full bg-gradient-to-r from-[#FF9419] via-[#FF021D] to-[#E600FF] px-6 py-3 text-[12px] font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(255,2,29,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(230,0,255,0.5)] hover:scale-105 active:scale-95 flex items-center justify-center normal-case pointer-events-auto z-30"
                    data-blobity
                >
                    Purchase Template
                </Link>

                <div className="flex flex-col sm:flex-row items-center justify-center sm:gap-1 md:gap-2">
                    <AnimatedBody text={"Designed & Engineered by"} className={"m-0 p-0"} />
                    <Link
                        href="https://github.com/edors"
                        target="_blank"
                        aria-label="edors GitHub"
                    >
                        <span className="underline underline-offset-2 hover:no-underline">
                            <AnimatedBody text={"edors"} className={"m-0 p-0"} />
                        </span>{" "}
                    </Link>
                </div>
            </motion.div>
        </motion.section>
    );
};

export default Footer;
