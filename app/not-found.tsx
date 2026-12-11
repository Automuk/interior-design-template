import { ArrowLeft, ArrowRight } from "lucide-react";
import TransitionLink from "@/components/motion/TransitionLink";

/**
 * An interior elevation: a quiet room where the one thing that matters is
 * missing. A pale, dashed ghost mark on the wall shows where a frame used to
 * hang, the mirror reflects nothing, and the lamp is lit for no one.
 *
 * Uses only the site's existing tokens:
 * --background, --surface, --limestone, --walnut, --muted, --font-sans
 */
function MissingRoomSvg() {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-auto w-full max-w-md lg:max-w-lg text-foreground"
    >
      {/* ── Room shell ─────────────────────────────────────────── */}
      {/* Wall */}
      <rect
        x="48"
        y="36"
        width="384"
        height="276"
        fill="var(--surface)"
        stroke="var(--limestone)"
        strokeWidth="1"
      />
      {/* Cornice */}
      <line x1="48" y1="46" x2="432" y2="46" stroke="var(--limestone)" strokeWidth="1" />
      {/* Floor */}
      <rect
        x="48"
        y="312"
        width="384"
        height="48"
        fill="var(--background)"
        stroke="var(--limestone)"
        strokeWidth="1"
      />
      {/* Skirting board */}
      <line x1="48" y1="304" x2="432" y2="304" stroke="var(--limestone)" strokeWidth="1" />
      {/* Floorboards */}
      <g stroke="var(--limestone)" strokeWidth="0.8" strokeOpacity="0.8">
        <line x1="48" y1="328" x2="432" y2="328" />
        <line x1="48" y1="344" x2="432" y2="344" />
        <line x1="92" y1="312" x2="92" y2="328" />
        <line x1="212" y1="312" x2="212" y2="328" />
        <line x1="338" y1="312" x2="338" y2="328" />
        <line x1="150" y1="328" x2="150" y2="344" />
        <line x1="276" y1="328" x2="276" y2="344" />
        <line x1="396" y1="328" x2="396" y2="344" />
        <line x1="104" y1="344" x2="104" y2="360" />
        <line x1="236" y1="344" x2="236" y2="360" />
        <line x1="362" y1="344" x2="362" y2="360" />
      </g>

      {/* ── Left: floor lamp ───────────────────────────────────── */}
      {/* Pool of light on the wall */}
      <path
        d="M70 166L122 166L142 296L50 296Z"
        fill="var(--limestone)"
        fillOpacity="0.22"
      />
      <path
        d="M74 176L58 262M118 176L134 262"
        stroke="var(--muted)"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        strokeOpacity="0.7"
      />
      {/* Stem */}
      <line x1="96" y1="166" x2="96" y2="330" stroke="var(--walnut)" strokeWidth="1.5" />
      {/* Shade */}
      <path
        d="M82 120H110L122 166H70Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line x1="76" y1="143" x2="116" y2="143" stroke="var(--limestone)" strokeWidth="1" />
      {/* Base */}
      <ellipse
        cx="96"
        cy="334"
        rx="18"
        ry="4"
        fill="var(--background)"
        stroke="var(--walnut)"
        strokeWidth="1.2"
      />

      {/* ── Centre: arched mirror over a console ───────────────── */}
      {/* Mirror frame */}
      <path
        d="M188 262V144A52 52 0 0 1 292 144V262Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Inner bevel */}
      <path
        d="M198 262V146A42 42 0 0 1 282 146V262"
        stroke="var(--walnut)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Glass glints: it reflects nothing */}
      <line x1="256" y1="236" x2="272" y2="196" stroke="var(--limestone)" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="262" y1="238" x2="274" y2="212" stroke="var(--limestone)" strokeWidth="1.2" strokeLinecap="round" />
      {/* Hanging cleat */}
      <circle cx="240" cy="99" r="1.6" fill="var(--walnut)" />

      {/* Console top */}
      <rect
        x="168"
        y="272"
        width="144"
        height="8"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* Apron + shelf */}
      <rect x="176" y="280" width="128" height="10" stroke="var(--limestone)" strokeWidth="1" />
      <line x1="176" y1="314" x2="304" y2="314" stroke="var(--limestone)" strokeWidth="1" />
      {/* Legs */}
      <line x1="178" y1="290" x2="178" y2="334" stroke="var(--walnut)" strokeWidth="1.5" />
      <line x1="302" y1="290" x2="302" y2="334" stroke="var(--walnut)" strokeWidth="1.5" />

      {/* Vase with a single branch */}
      <path
        d="M200 272C196 258 200 246 206 242H210C216 246 220 258 216 272Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M208 242C206 226 214 210 224 198M208 242C210 228 203 218 197 208"
        stroke="var(--walnut)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <g stroke="var(--walnut)" strokeWidth="0.9" strokeOpacity="0.8">
        <ellipse cx="226" cy="196" rx="3" ry="5" transform="rotate(35 226 196)" />
        <ellipse cx="217" cy="212" rx="2.6" ry="4.4" transform="rotate(60 217 212)" />
        <ellipse cx="195" cy="206" rx="2.6" ry="4.4" transform="rotate(-35 195 206)" />
        <ellipse cx="203" cy="224" rx="2.4" ry="4" transform="rotate(-55 203 224)" />
      </g>

      {/* Books and a stone sphere */}
      <rect x="250" y="264" width="40" height="8" fill="var(--background)" stroke="currentColor" strokeWidth="1" />
      <rect x="254" y="256" width="32" height="8" fill="var(--background)" stroke="var(--walnut)" strokeOpacity="0.7" strokeWidth="1" />
      <circle cx="270" cy="250" r="6" fill="var(--background)" stroke="var(--walnut)" strokeWidth="1" />

      {/* ── Right: lounge chair + the missing frame ────────────── */}
      {/* Ghost mark where a frame was removed */}
      <rect
        x="352"
        y="124"
        width="48"
        height="64"
        fill="var(--limestone)"
        fillOpacity="0.35"
        stroke="var(--muted)"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      {/* Hanging wire and nail */}
      <path
        d="M356 124L376 106L396 124"
        stroke="var(--muted)"
        strokeWidth="0.8"
        strokeDasharray="2 3"
      />
      <circle cx="376" cy="106" r="1.8" fill="var(--walnut)" />

      {/* Chair shadow */}
      <ellipse cx="376" cy="338" rx="48" ry="3.5" fill="var(--walnut)" fillOpacity="0.1" />
      {/* Back */}
      <rect
        x="342"
        y="232"
        width="68"
        height="58"
        rx="10"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Legs */}
      <line x1="346" y1="314" x2="342" y2="336" stroke="var(--walnut)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="406" y1="314" x2="410" y2="336" stroke="var(--walnut)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Seat */}
      <rect
        x="336"
        y="286"
        width="80"
        height="28"
        rx="6"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="350" y1="300" x2="402" y2="300" stroke="var(--limestone)" strokeWidth="1" />
      {/* Arms */}
      <rect x="328" y="268" width="16" height="46" rx="7" fill="var(--background)" stroke="currentColor" strokeWidth="1.2" />
      <rect x="408" y="268" width="16" height="46" rx="7" fill="var(--background)" stroke="currentColor" strokeWidth="1.2" />
      {/* Throw draped over one arm */}
      <path
        d="M410 272C418 274 424 282 424 294C424 304 420 312 414 318"
        stroke="var(--walnut)"
        strokeOpacity="0.75"
        strokeWidth="1"
      />

      {/* ── Rug, in plan-oblique ───────────────────────────────── */}
      <path
        d="M132 338H348L366 358H114Z"
        fill="var(--surface)"
        fillOpacity="0.9"
        stroke="var(--walnut)"
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M144 343H336L350 354H130Z"
        stroke="var(--limestone)"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* ── Drafting datum, ticks and captions ─────────────────── */}
      <line x1="20" y1="360" x2="460" y2="360" stroke="var(--walnut)" strokeOpacity="0.45" strokeWidth="1" />
      <path
        d="M48 378H432M48 372V384M240 374V382M432 372V384"
        stroke="var(--walnut)"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <text
        x="240"
        y="72"
        textAnchor="middle"
        fill="var(--walnut)"
        fontSize="11"
        letterSpacing="0.12em"
        fontFamily="var(--font-sans)"
      >
        Room 404
      </text>
      <text
        x="240"
        y="402"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="10"
        letterSpacing="0.1em"
        fontFamily="var(--font-sans)"
      >
        Nothing hangs here yet
      </text>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[82svh] max-w-[90rem] items-center px-5 sm:px-6 pt-28 pb-16 sm:py-32 md:px-12 md:py-40 lg:px-16">
      <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h1 className="display-heading text-foreground max-w-xl">
            The requested space could not be found.
          </h1>
          <p className="mt-6 editorial-body max-w-md text-walnut">
            The room or entry you are looking for does not exist within this
            archive. Return to the studio home or explore our selected
            architectural works.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
            <TransitionLink href="/" className="editorial-link text-foreground">
              <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              <span>Return home</span>
            </TransitionLink>
            <TransitionLink
              href="/projects"
              className="editorial-link text-foreground"
            >
              <span>View projects</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-start lg:justify-end">
          <MissingRoomSvg />
        </div>
      </div>
    </section>
  );
}