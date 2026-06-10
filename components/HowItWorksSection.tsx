"use client";

const STEPS = [
  {
    side: "left",
    title: "Call Comes In",
    description:
      "Customer calls your business number — AI answers in under a second with a natural voice.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    side: "right",
    title: "Caller Identified",
    description:
      "Phone number is matched to your CRM instantly, pulling up history and preferences.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    side: "left",
    title: "Intent Understood",
    description:
      "AI detects if they want to book, ask pricing, report an emergency, or reschedule.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
  {
    side: "right",
    title: "Appointment Booked",
    description:
      "Available slots are checked and confirmed in real-time — no back and forth.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    side: "left",
    title: "CRM Updated",
    description:
      "New leads are created or existing records updated with call details and notes.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M20 8v6M23 11h-6" />
      </svg>
    ),
  },
  {
    side: "right",
    title: "Confirmation Sent",
    description:
      "Caller receives an instant SMS and email confirmation with all the details.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        background: "#0a0f0f",
        padding: "100px 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle top border */}
      <div style={{
        position: "absolute", top: 0, left: "20%", right: "20%", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,229,192,0.2), transparent)",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "5rem", animation: "fadeSlideUp 0.5s ease both" }}>
          <h2 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "#f0faf8",
            marginBottom: "1rem",
          }}>
            How It <span style={{ color: "#00e5c0" }}>Works</span>
          </h2>
          <p style={{
            fontSize: "1.05rem",
            color: "#7a9e9a",
            lineHeight: 1.6,
          }}>
            From ring to resolution in seconds — fully automated.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>

          {/* Vertical line */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: "1px",
            transform: "translateX(-50%)",
            background: "linear-gradient(to bottom, transparent, rgba(0,229,192,0.25) 5%, rgba(0,229,192,0.25) 95%, transparent)",
          }} />

          {/* Steps */}
          {STEPS.map((step, i) => (
            <TimelineStep key={step.title} {...step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineStep({
  side,
  title,
  description,
  icon,
  index,
}: {
  side: "left" | "right";
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) {
  const isLeft = side === "left";

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "3.5rem",
      position: "relative",
      animation: `fadeSlideUp 0.5s ease ${index * 80}ms both`,
    }}>
      {/* Left content */}
      <div style={{
        flex: 1,
        textAlign: isLeft ? "right" : "left",
        paddingRight: isLeft ? "2.5rem" : 0,
        paddingLeft: isLeft ? 0 : "2.5rem",
        opacity: isLeft ? 1 : 0,
        pointerEvents: isLeft ? "auto" : "none",
      }}>
        {isLeft && <StepContent title={title} description={description} align="right" />}
      </div>

      {/* Center icon node */}
      <div style={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        background: "rgba(0,229,192,0.08)",
        border: "1.5px solid rgba(0,229,192,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#00e5c0",
        flexShrink: 0,
        zIndex: 1,
        boxShadow: "0 0 20px rgba(0,229,192,0.1)",
      }}>
        {icon}
      </div>

      {/* Right content */}
      <div style={{
        flex: 1,
        paddingLeft: !isLeft ? "2.5rem" : 0,
        paddingRight: !isLeft ? 0 : "2.5rem",
        opacity: !isLeft ? 1 : 0,
        pointerEvents: !isLeft ? "auto" : "none",
      }}>
        {!isLeft && <StepContent title={title} description={description} align="left" />}
      </div>
    </div>
  );
}

function StepContent({
  title,
  description,
  align,
}: {
  title: string;
  description: string;
  align: "left" | "right";
}) {
  return (
    <div style={{ textAlign: align }}>
      <h3 style={{
        fontFamily: "Syne, sans-serif",
        fontWeight: 700,
        fontSize: "1.05rem",
        color: "#f0faf8",
        marginBottom: "0.5rem",
        letterSpacing: "-0.01em",
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: "0.875rem",
        color: "#7a9e9a",
        lineHeight: 1.7,
        maxWidth: 280,
        marginLeft: align === "right" ? "auto" : 0,
      }}>
        {description}
      </p>
    </div>
  );
}
