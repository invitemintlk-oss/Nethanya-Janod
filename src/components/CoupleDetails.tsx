import React from 'react';
import { motion } from 'motion/react';

export const CoupleDetails: React.FC = () => {
  return (
    <div className="w-full relative bg-brand-ivory">
      
      {/* Quote band */}
      <div className="relative w-full overflow-hidden bg-[#FFFDF9] flex flex-col items-center justify-center px-6 py-24 sm:py-32">
        <div className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/linen.png')]" />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 font-serif italic text-[1.6rem] sm:text-4xl leading-snug text-[#33241A] text-center max-w-[20rem] sm:max-w-xl"
        >
          “Two hearts, one beautiful journey, a lifetime of memories yet to come.”
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="relative z-10 flex items-center gap-3 w-36 my-6"
        >
          <span className="h-px flex-1 bg-gradient-to-l from-[#A8833F] to-transparent" />
          <span className="w-1.5 h-1.5 rotate-45 border border-[#A8833F]" />
          <span className="h-px flex-1 bg-gradient-to-r from-[#A8833F] to-transparent" />
        </motion.div>
        <p className="relative z-10 font-script text-[2.6rem] sm:text-5xl leading-none text-[#8E6E36]">Nethanya &amp; Janod</p>
        <p className="relative z-10 font-engraved font-semibold tracking-[0.4em] pl-[0.4em] text-[10px] text-[#A8833F] mt-3">21 · 01 · 2027</p>
      </div>

      {/* 6. Family Details — engraved stationery card */}
      <div className="relative flex justify-center px-4 py-20 sm:py-32 overflow-hidden bg-[#FBF8F1]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,246,238,0.55)_0%,rgba(236,226,208,0.35)_100%)]" />
          <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/linen.png')]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl bg-[#FBF7EF] p-2.5 sm:p-3 shadow-[0_30px_60px_-20px_rgba(60,40,15,0.35)]"
        >
          {/* Double gilt border */}
          <div className="relative border border-[#A8833F]/70 p-1.5">
            <div className="relative border border-[#A8833F]/35 px-6 py-12 sm:px-14 sm:py-16">

              {/* Gilt corner brackets */}
              {['top-2 left-2 border-t border-l', 'top-2 right-2 border-t border-r', 'bottom-2 left-2 border-b border-l', 'bottom-2 right-2 border-b border-r'].map((pos) => (
                <span key={pos} className={`absolute ${pos} w-7 h-7 border-[#8E6E36]`} />
              ))}

              {/* Heading */}
              <div className="text-center relative z-10">
                <img
                  src="/nj-crest.png"
                  alt=""
                  className="w-16 sm:w-20 mx-auto mb-5"
                />
                <p className="font-engraved font-semibold uppercase tracking-[0.4em] pl-[0.4em] text-[11px] sm:text-xs text-[#5E431A]">
                  The Families
                </p>
                <p className="font-serif italic font-medium text-[17px] sm:text-xl text-[#33241A] mt-3 max-w-xs mx-auto leading-snug">
                  With hearts full of gratitude, two families become one
                </p>
                <div className="flex items-center justify-center gap-3 w-40 mx-auto mt-6 mb-10">
                  <span className="h-px flex-1 bg-gradient-to-l from-[#8E6E36] to-transparent" />
                  <span className="w-1.5 h-1.5 rotate-45 border border-[#8E6E36]" />
                  <span className="h-px flex-1 bg-gradient-to-r from-[#8E6E36] to-transparent" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-10 md:gap-8 justify-between text-center">

                {/* Groom's family */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 1.2 }}
                  className="flex-1 flex flex-col items-center"
                >
                  <p className="font-engraved font-semibold uppercase tracking-[0.3em] pl-[0.3em] text-[10px] text-[#5E431A]">The Groom</p>
                  <h3 className="font-script text-[3.2rem] sm:text-6xl leading-[1.15] text-[#140D08]">Janod</h3>
                  <p className="font-serif italic font-medium text-base sm:text-lg text-[#33241A] mb-4">beloved son of</p>
                  <p className="font-engraved font-semibold text-[13px] sm:text-[15px] tracking-[0.06em] leading-relaxed text-[#140D08] max-w-[17rem]">
                    Mr. &amp; Mrs. Bandara
                  </p>
                </motion.div>

                {/* Ornamental separator: horizontal on phones, vertical on desktop */}
                <div className="flex md:hidden items-center justify-center gap-3 w-48 mx-auto">
                  <span className="h-px flex-1 bg-gradient-to-l from-[#8E6E36] to-transparent" />
                  <span className="font-script text-[2.6rem] text-[#5E431A] leading-none">&amp;</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#8E6E36] to-transparent" />
                </div>
                <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-[#8E6E36]/60 to-transparent" />

                {/* Bride's family */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 1.2 }}
                  className="flex-1 flex flex-col items-center"
                >
                  <p className="font-engraved font-semibold uppercase tracking-[0.3em] pl-[0.3em] text-[10px] text-[#5E431A]">The Bride</p>
                  <h3 className="font-script text-[3.2rem] sm:text-6xl leading-[1.15] text-[#140D08]">Nethanya</h3>
                  <p className="font-serif italic font-medium text-base sm:text-lg text-[#33241A] mb-4">beloved daughter of</p>
                  <p className="font-engraved font-semibold text-[13px] sm:text-[15px] tracking-[0.06em] leading-relaxed text-[#140D08]">
                    Mr. &amp; Mrs. Dissanayake
                  </p>
                </motion.div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
};
