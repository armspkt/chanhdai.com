"use client"

import type { TargetAndTransition } from "motion/react"
import { motion } from "motion/react"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const initialProps: TargetAndTransition = {
  pathLength: 0,
  opacity: 0,
}

const animateProps: TargetAndTransition = {
  pathLength: 1,
  opacity: 1,
}

export type AppleHelloEffectThaiProps = Omit<
  ComponentProps<typeof motion.svg>,
  "durationScale" | "onAnimationComplete"
> & {
  /**
   * Scales the duration and delay of the handwriting animation.
   * Values below 1 speed up, values above 1 slow down.
   * @defaultValue 1
   */
  durationScale?: number
  /** Called when the full handwriting animation completes. */
  onAnimationComplete?: () => void
}

export function AppleHelloEffectThai({
  className,
  durationScale = 1,
  onAnimationComplete,
  ...props
}: AppleHelloEffectThaiProps) {
  const calc = (x: number) => x / durationScale

  return (
    <motion.svg
      className={cn("h-20", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 699 272"
      fill="none"
      stroke="currentColor"
      strokeWidth="14.8883"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <title>สวัสดี</title>

      {/* ส – lower loop */}
      <motion.path
        d="M8.68491 237.717C10.4219 224.566 21.0919 211.911 37.9653 211.911C53.3499 211.911 62.5311 223.077 62.5311 237.221C62.5311 251.861 50.8685 262.035 35.7321 262.035C18.6105 262.035 7.44421 248.883 7.44421 228.784C7.44421 196.278 30.5211 173.945 66.2531 173.945C109.926 173.945 134.74 210.67 127.543 263.772"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: "easeInOut",
          opacity: { duration: 0.15 },
        }}
      />

      {/* ส – upper sweep */}
      <motion.path
        d="M127.544 263.772C160.546 156.824 134.084 94.4508 64.8531 94.4508C38.1807 94.4508 23.662 104.329 23.662 117.28C23.662 129.684 37.7816 138.213 68.2384 138.213C112.589 138.213 143.377 117.272 155.831 80.1488"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: "easeInOut",
          delay: calc(0.3),
          opacity: { duration: 0.15, delay: calc(0.3) },
        }}
      />

      {/* ว – body */}
      <motion.path
        d="M279.156 244.665C279.156 224.814 266.998 212.407 252.109 212.407C236.476 212.407 225.062 223.325 225.062 237.469C225.062 251.861 236.228 262.035 251.613 262.035C276.675 262.035 294.293 232.01 294.293 185.856C294.293 128.288 267.99 95.5334 226.303 95.5334C214.144 95.5334 202.233 99.2555 192.308 104.963"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.6),
          ease: "easeInOut",
          delay: calc(0.7),
          opacity: { duration: 0.3, delay: calc(0.7) },
        }}
      />

      {/* ั – upper vowel mark */}
      <motion.path
        d="M267.246 57.0719C291.563 57.0719 300.496 43.9206 300.496 31.2655C300.496 18.1141 289.826 7.44414 274.938 7.44414C260.794 7.44414 249.876 17.6178 249.876 32.0099C249.876 54.5905 276.675 69.9752 311.166 69.9752C346.65 69.9752 366.501 53.1017 378.412 30.7692"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.25),
          ease: "easeInOut",
          delay: calc(1.3),
          opacity: { duration: 0.12, delay: calc(1.3) },
        }}
      />

      {/* ส – lower loop (2nd) */}
      <motion.path
        d="M343.176 237.717C344.913 224.566 355.583 211.911 372.457 211.911C387.841 211.911 397.022 223.077 397.022 237.221C397.022 251.861 385.36 262.035 370.223 262.035C353.102 262.035 341.936 248.883 341.936 228.784C341.936 196.278 365.012 173.945 400.744 173.945C444.417 173.945 469.231 210.67 462.035 263.772"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: "easeInOut",
          delay: calc(1.6),
          opacity: { duration: 0.15, delay: calc(1.6) },
        }}
      />

      {/* ส – upper sweep (2nd) */}
      <motion.path
        d="M462.035 263.772C495.037 156.824 468.575 94.4508 399.344 94.4508C372.672 94.4508 358.153 104.329 358.153 117.28C358.153 129.684 372.273 138.213 402.73 138.213C447.08 138.213 477.869 117.272 490.323 80.1488"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.45),
          ease: "easeInOut",
          delay: calc(1.9),
          opacity: { duration: 0.22, delay: calc(1.9) },
        }}
      />

      {/* ด – top circle */}
      <motion.path
        d="M626.055 172.705C626.055 187.841 615.633 198.511 600 198.511C584.367 198.511 573.449 188.089 573.449 173.945C573.449 159.801 584.367 149.131 599.256 149.131C615.881 149.131 627.295 161.538 627.295 180.893C627.295 229.032 577.667 263.027 538.213 263.523"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.25),
          ease: "easeInOut",
          delay: calc(2.4),
          opacity: { duration: 0.12, delay: calc(2.4) },
        }}
      />

      {/* ด – main body */}
      <motion.path
        d="M537.965 263.524C532.258 246.154 529.032 226.303 529.032 203.97C529.032 138.71 559.554 95.5335 605.956 95.7816C645.41 95.7816 671.961 128.536 671.961 178.412C671.961 205.707 662.531 237.469 646.65 264.268"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: "easeInOut",
          delay: calc(2.65),
          opacity: { duration: 0.15, delay: calc(2.65) },
        }}
      />

      {/* ี – accent arc */}
      <motion.path
        d="M679.405 66.2531C671.712 37.9652 652.606 14.8883 623.077 14.8883C594.541 14.8883 573.819 33.3312 566.005 59.8014"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.2),
          ease: "easeInOut",
          delay: calc(3.0),
          opacity: { duration: 0.1, delay: calc(3.0) },
        }}
      />

      {/* ี – accent base */}
      <motion.path
        d="M566.005 59.8015C609.926 49.8759 649.628 55.8312 680.645 73.9454"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.1),
          ease: "easeInOut",
          delay: calc(3.2),
          opacity: { duration: 0.05, delay: calc(3.2) },
        }}
      />

      {/* ี – accent tail (sign) */}
      <motion.path
        d="M680.645 73.9454C685.112 53.1017 689.082 27.2953 691.067 8.68483"
        style={{ strokeLinecap: "round" }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.1),
          ease: "easeInOut",
          delay: calc(3.3),
          opacity: { duration: 0.05, delay: calc(3.3) },
        }}
        onAnimationComplete={onAnimationComplete}
      />
    </motion.svg>
  )
}
