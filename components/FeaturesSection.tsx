"use client";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>
      </svg>
    ),
    title: "Natural AI Voice",
    description: "Lifelike conversations that customers can't distinguish from a real receptionist.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "CRM Integration",
    description: "Instantly identifies callers and pulls up their full history from your CRM.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/>
      </svg>
    ),
    title: "Smart Scheduling",
    description: "Books, reschedules, and cancels appointments based on real-time availability.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: "SMS & Email",
    description: "Automatic confirmations, reminders, and follow-ups sent after every call.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Emergency Detection",
    description: "Recognizes urgent calls and escalates immediately to on-call staff.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>
      </svg>
    ),
    title: "Call Analytics",
    description: "Track call volume, intent breakdown, booking rates, and customer satisfaction.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        background: "#0d1a1a",
        padding: "100px 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle top border glow */}
      <div style={{
        position: "absolute", top: 0, left: "20%", right: "20%", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,229,192,0.3), transparent)",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "#f0faf8",
            marginBottom: "1rem",
          }}>
            Everything Your Phone System{" "}
            <span style={{ color: "#f59e0b" }}>Should Be</span>
          </h2>
          <p style={{
            fontSize: "1.05rem",
            color: "#7a9e9a",
            maxWidth: 480,
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Built for service businesses that can't afford to miss a single call.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.25rem",
        }}>
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div
      style={{
        background: "#0c1515",
        border: "1px solid rgba(0,229,192,0.1)",
        borderRadius: "12px",
        padding: "2rem",
        transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
        animation: `fadeSlideUp 0.5s ease ${delay}ms both`,
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,229,192,0.3)";
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,229,192,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,229,192,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Icon */}
      <div style={{
        width: 44,
        height: 44,
        borderRadius: "10px",
        background: "rgba(0,229,192,0.08)",
        border: "1px solid rgba(0,229,192,0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#00e5c0",
        marginBottom: "1.25rem",
      }}>
        {icon}
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: "Syne, sans-serif",
        fontWeight: 700,
        fontSize: "1rem",
        color: "#f0faf8",
        marginBottom: "0.6rem",
        letterSpacing: "-0.01em",
      }}>
        {title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: "0.875rem",
        color: "#7a9e9a",
        lineHeight: 1.65,
        margin: 0,
      }}>
        {description}
      </p>
    </div>
  );
}
