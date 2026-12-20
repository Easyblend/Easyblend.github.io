import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 sm:py-40 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>About</SectionLabel>

        {/* asymmetric: huge type left, small notes right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mt-10 grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-20"
        >
          <h2 className="serif text-[clamp(40px,7.5vw,108px)] leading-[0.95] text-fg">
            I build{" "}
            <span className="serif-it text-fg-mute">software</span>
            <br />
            that earns its{" "}
            <span className="serif-it text-fg-mute">keep</span>
            <span className="text-accent">.</span>
          </h2>

          <div className="space-y-6 text-fg-mute text-base sm:text-lg leading-relaxed lg:pt-6">
            <p className="text-fg">
              I'm a software engineer in Paris focused on{" "}
              <em className="serif-it text-fg">distributed systems</em>,
              backend services, and platform reliability. I work across the
              stack, but I'm most interested in how systems communicate, scale,
              and stay dependable.
            </p>
            <p>
              I care about latency, failure modes, and observability. I've
              load-tested services at up to 1,000 concurrent users, improved
              P99 response latency by 45%, and built event-driven processing
              with RabbitMQ and Spring Boot.
            </p>
            <p>
              I currently work on quality and platform reliability at{" "}
              <a
                href="https://www.shift-technology.com"
                target="_blank"
                rel="noreferrer"
                className="ulink text-fg"
              >
                Shift Technology
              </a>{" "}
              for Force, an AI fraud-detection SaaS used by AXA, Allstate, and
              other tier-1 insurers.
            </p>
          </div>
        </motion.div>

        {/* numbers row, big and bare — no cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-bg-line pt-10"
        >
          <Stat value="5+" label="years writing prod code" />
          <Stat value="13" label="shipped projects" />
          <Stat value="3" label="production roles" />
          <Stat value="∞" label="cups of coffee" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="serif text-[clamp(48px,7vw,84px)] text-fg leading-none">
        {value}
      </span>
      <span className="mono text-[11px] uppercase tracking-widest text-fg-mute">
        {label}
      </span>
    </div>
  );
}

// Public so other sections share the visual rhythm
export function SectionLabel({
  children,
  number: _number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return <span className="eyebrow">{children}</span>;
}
