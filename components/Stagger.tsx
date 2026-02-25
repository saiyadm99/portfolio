"use client";

import type React from "react";
import { createContext, useContext, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  y?: number;
  once?: boolean;
  amount?: number;
};

export function Stagger({
  children,
  className,
  delayChildren = 0.08,
  staggerChildren = 0.08,
  y = 14,
  once = true,
  amount = 0.25,
}: StaggerProps){
  const reduce = useReducedMotion();

  const parent: Variants = {
    hidden: {},
    show: {
      transition: reduce ? { duration: 0 } : { delayChildren, staggerChildren },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduce
        ? { duration: 0 }
        : { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      <StaggerChildVariants.Provider value={child}>
        {children}
      </StaggerChildVariants.Provider>
    </motion.div>
  );
}

const StaggerChildVariants = createContext<Variants | null>(null);

function useStaggerChildVariants(){
  const v = useContext(StaggerChildVariants);
  if (!v) throw new Error("StaggerItem must be used within <Stagger>.");
  return v;
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  motionProps?: any;
};

export function StaggerItem({ children, className, as = "div", motionProps }: StaggerItemProps){
  const variants = useStaggerChildVariants();
  const Comp = (motion as any)[as] || motion.div;

  return (
    <Comp className={className} variants={variants} {...(motionProps || {})}>
      {children}
    </Comp>
  );
}