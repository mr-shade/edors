import { inter } from "../fonts/inter";
import { motion } from "framer-motion";
import HeroBackground from "../components/background/HeroBackground";
import React from "react";
import AnimatedTitle from "../animations/AnimatedTitle";
import Link from "next/link";


const Hero = () => {
    return (
        <motion.section
            className="relative z-10 flex h-[100vh] w-full justify-center"
            id="home"
            initial="initial"
            animate="animate"
        >
            <HeroBackground />
            <div className="mt-10 flex flex-col items-center justify-center sm:mt-0 z-20">
                <div
                    className={`relative flex flex-col items-center justify-center ${inter.className} pointer-events-none`}
                >                 
                    <AnimatedTitle
                        text={"We engineer growth. We are edors."}
                        className={
                            "mb-1 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-8 md:text-[60px] lg:text-[80px]"
                        }
                        wordSpace={"mr-[10px]"}
                        charSpace={"mr-[0.001em]"}
                    />                  
                </div>
                <motion.div
                    className="mt-6 sm:mt-8 z-30"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                >
                    <Link
                        href="https://payments.cashfree.com/forms/edors"
                        target="_blank"
                        className="rounded-full bg-gradient-to-r from-[#FF9419] via-[#FF021D] to-[#E600FF] px-8 py-4 text-[16px] font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(255,2,29,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(230,0,255,0.6)] hover:scale-105 active:scale-95 flex items-center justify-center"
                        data-blobity
                    >
                        Purchase Template
                    </Link>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Hero;
