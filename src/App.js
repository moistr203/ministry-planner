import { useState } from "react";

const themes = [
  {
    id: "better-together",
    name: "Better Together",
    color: "#E8A838",
    accent: "#FFF3D6",
    icon: "🤝",
    scripture: "Proverbs 27:17 — As iron sharpens iron, so one person sharpens another.",
    youthLesson: "What makes a great team? Explore how God designed us to need each other — not just tolerate each other. Discuss trust, gifts, and what it means to link arms.",
    kidsLesson: "We're Better Together! Use a rope activity — one strand breaks easy, many strands together are strong. God made us for friendship and community.",
    discussion: [
      "Who is someone in your life that makes you better? Why?",
      "What gifts do YOU bring to a group?",
      "What concerns you about working with others?",
      "What do you want your relationships here to look like this summer?",
    ],
  },
  {
    id: "opportunity",
    name: "Opportunity",
    color: "#4C9F70",
    accent: "#D6F0E2",
    icon: "🚪",
    scripture: "Deuteronomy 31:6 — Be strong and courageous. Do not be afraid... for the Lord your God goes with you.",
    youthLesson: "God puts open doors in front of us every day. The question is: will we walk through them? Explore missed opportunities, fear, and what it looks like to say yes to God.",
    kidsLesson: "God's Big Adventure! Every day is a new door God opens. What would happen if we said YES to what God puts in front of us today?",
    discussion: [
      "What opportunity today scared you OR excited you?",
      "What's one opportunity you wish you had taken advantage of?",
      "Have you ever had to forgive someone — or needed forgiveness yourself?",
      "Do you avoid opportunities or look forward to them?",
    ],
  },
  {
    id: "value",
    name: "Value",
    color: "#7B5EA7",
    accent: "#EDE6F7",
    icon: "💎",
    scripture: "Matthew 13:44-46 — The kingdom of heaven is like treasure hidden in a field...",
    youthLesson: "You are not what you do. Your value is not performance-based. Dig into where our sense of worth comes from and why God's view of us is the only one that holds.",
    kidsLesson: "You Are a Treasure! God made you on purpose, and He thinks you are incredibly valuable — not because of what you do, but because of who you are.",
    discussion: [
      "What is the most valuable thing you own?",
      "Do you value more: what you DO, or who you ARE?",
      "Who treats you like you are valuable?",
      "What traits do you value in other people?",
    ],
  },
  {
    id: "kindness",
    name: "Kindness",
    color: "#E05C7A",
    accent: "#FDEAF0",
    icon: "🌱",
    scripture: "1 Corinthians 13:4 — Love is patient. Love is kind.",
    youthLesson: "Kindness isn't weakness — it's a superpower. What does it look like to be genuinely kind, even when you don't feel like it? And where does that strength come from?",
    kidsLesson: "Kindness Is Contagious! One small act of kindness spreads like seeds. Let's talk about ways to plant kindness seeds in our friends, family, and community.",
    discussion: [
      "Who is the kindest person you know — what makes them that way?",
      "What is the kindest thing someone has done for you?",
      "Is it genuine to be kind when you don't feel like it?",
      "How can our group practice being kind together?",
    ],
  },
  {
    id: "honor",
    name: "Honor",
    color: "#2B6CB0",
    accent: "#D6E8FA",
    icon: "🛡️",
    scripture: "Romans 12:10 — Be devoted to one another in love. Honor one another above yourselves.",
    youthLesson: "Honor is doing the right thing even when no one is watching. Explore integrity, truth-telling, and what it means to honor God, others, and yourself.",
    kidsLesson: "What Does Honor Look Like? Honor means treating people the way God treats them — with respect and care. Let's find ways to honor the people around us.",
    discussion: [
      "Honor means doing the right thing when no one is looking. Why is that hard?",
      "Describe a time you acted with honor.",
      "Who do you know that lives with honor?",
      "What does it look like to honor God with your life?",
    ],
  },
  {
    id: "mindfulness",
    name: "Mindfulness",
    color: "#2C9B8F",
    accent: "#D6F3F0",
    icon: "🌿",
    scripture: "Philippians 4:6 — Do not be anxious about anything... the peace of God will guard your hearts and minds.",
    youthLesson: "In a noisy world, being present is a spiritual act. Talk about gratitude, prayer, and what it means to actually slow down and be where God has placed you.",
    kidsLesson: "God Is Right Here! Mindfulness means paying attention to what's around us — and thanking God for it. Practice a moment of stillness and gratitude together.",
    discussion: [
      "Where do you feel most at peace?",
      "Does thinking about God bring you peace or anxiety?",
      "What is your favorite memory?",
      "What was a time you felt you were at your best?",
    ],
  },
  {
    id: "strength",
    name: "Strength",
    color: "#C05621",
    accent: "#FDE8D8",
    icon: "⚡",
    scripture: "2 Corinthians 12:9 — My power is made perfect in weakness.",
    youthLesson: "Real strength isn't about never breaking. It's about what you're made of when you do. Explore weakness, vulnerability, and how God's power shows up in our limitations.",
    kidsLesson: "Strong Inside and Out! God gives us strength — not just muscles, but strength to be brave, kind, and keep going even when things are hard.",
    discussion: [
      "Where are you strong? Where are you weak?",
      "What does it mean that braveness is NOT the absence of fear?",
      "How does knowing others are strong where you're weak help you?",
      "How can we strengthen each other as a group?",
    ],
  },
];

const sundays = [
  { date: "June 1", label: "June 1", note: "VBS Prep Week begins" },
  { date: "June 8", label: "June 8", note: "VBS Week — lighter session" },
  { date: "June 15", label: "June 15", note: "" },
  { date: "June 22", label: "June 22", note: "Post HS Mission Trip" },
  { date: "June 29", label: "June 29", note: "MS Mission Exp. starts June 30" },
  { date: "July 6", label: "July 6", note: "" },
  { date: "July 13", label: "July 13", note: "Post Beach Trip" },
  { date: "July 20", label: "July 20", note: "Camp Northlake Week" },
];

const themeOrder = [
  "better-together",
  "opportunity",
  "value",
  "kindness",
  "honor",
  "mindfulness",
  "strength",
  "better-together",
];

export default function MinistryPlanner() {
  const [activeTab, setActiveTab] = useState("calendar");
  const [selectedSunday, setSelectedSunday] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState("youth");
  const [expandedTheme, setExpandedTheme] = useState(null);

  const getTheme = (id) => themes.find((t) => t.id === id);

  const scheduledThemes = sundays.map((s, i) => ({
    ...s,
    theme: getTheme(themeOrder[i % themeOrder.length]),
  }));

  const selected = selectedSunday !== null ? scheduledThemes[selectedSunday] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f1923 0%, #1a2d3d 50%, #0f1923 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#f0ead6",
      padding: "0",
    }}>
      <div style={{
        background: "linear-gradient(90deg, #1a3a2a, #2a1a3a)",
        borderBottom: "2px solid #E8A838",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#E8A838", textTransform: "uppercase", marginBottom: "4px" }}>
            Northlake Church
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(22px, 4vw, 32px)", fontWeight: "700", color: "#f0ead6" }}>
            Summer Ministry Planner
          </h1>
          <div style={{ fontSize: "13px", color: "#a0b8a0", marginTop: "4px" }}>NYM · NKM · Summer 2025</div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {["calendar", "themes"].map((tab) => (
            <button key={tab} onClick={() => { setActiveTab(tab); setSelectedSunday(null); }} style={{
              padding: "8px 20px",
              borderRadius: "20px",
              border: activeTab === tab ? "2px solid #E8A838" : "2px solid #445",
              background: activeTab === tab ? "#E8A838" : "transparent",
              color: activeTab === tab ? "#1a1a1a" : "#f0ead6",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: activeTab === tab ? "700" : "400",
              fontFamily: "inherit",
              textTransform: "capitalize",
              transition: "all 0.2s",
            }}>
              {tab === "calendar" ? "📅 Calendar" : "📖 Themes"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 20px", maxWidth: "900px", margin: "0 auto" }}>
        {activeTab === "calendar" && !selected && (
          <div>
            <p style={{ color: "#a0b8a0", fontSize: "14px", marginBottom: "20px", textAlign: "center" }}>
              Tap a Sunday to see the full lesson plan for that week
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "14px" }}>
              {scheduledThemes.map((s, i) => (
                <div key={i} onClick={() => setSelectedSunday(i)} style={{
                  background: `linear-gradient(135deg, ${s.theme.color}22, ${s.theme.color}44)`,
                  border: `1.5px solid ${s.theme.color}66`,
                  borderRadius: "12px",
                  padding: "16px",
                  cursor: "pointer",
                }}>
                  <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.theme.icon}</div>
                  <div style={{ fontSize: "18px", fontWeight: "700", color: s.theme.color }}>{s.date}</div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "#f0ead6", marginTop: "2px" }}>{s.theme.name}</div>
                  {s.note && (
                    <div style={{ marginTop: "8px", fontSize: "11px", color: "#E8A838", background: "#E8A83822", borderRadius: "6px", padding: "4px 8px" }}>
                      ⚑ {s.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "calendar" && selected && (
          <div>
            <button onClick={() => setSelectedSunday(null)} style={{
              background: "transparent", border: "1px solid #445", color: "#a0b8a0",
              borderRadius: "8px", padding: "6px 14px", cursor: "pointer", fontSize: "13px",
              fontFamily: "inherit", marginBottom: "20px",
            }}>
              ← Back to Calendar
            </button>
            <div style={{
              background: `linear-gradient(135deg, ${selected.theme.color}22, ${selected.theme.color}11)`,
              border: `2px solid ${selected.theme.color}`,
              borderRadius: "16px", padding: "24px", marginBottom: "20px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <span style={{ fontSize: "40px" }}>{selected.theme.icon}</span>
                <div>
                  <div style={{ fontSize: "12px", color: selected.theme.color, letterSpacing: "3px", textTransform: "uppercase" }}>
                    {selected.date}
                  </div>
                  <h2 style={{ margin: 0, fontSize: "26px", color: "#f0ead6" }}>{selected.theme.name}</h2>
                </div>
              </div>
              {selected.note && (
                <div style={{ background: "#E8A83833", border: "1px solid #E8A838", borderRadius: "8px", padding: "8px 12px", fontSize: "13px", color: "#E8A838", marginBottom: "12px" }}>
                  📌 {selected.note}
                </div>
              )}
              <div style={{ fontStyle: "italic", color: "#a0c0a0", fontSize: "14px", lineHeight: "1.6", borderLeft: `3px solid ${selected.theme.color}`, paddingLeft: "12px" }}>
                {selected.theme.scripture}
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              {["youth", "kids"].map((g) => (
                <button key={g} onClick={() => setSelectedGroup(g)} style={{
                  flex: 1, padding: "12px", borderRadius: "10px",
                  border: selectedGroup === g ? `2px solid ${selected.theme.color}` : "2px solid #334",
                  background: selectedGroup === g ? `${selected.theme.color}33` : "transparent",
                  color: selectedGroup === g ? selected.theme.color : "#778",
                  cursor: "pointer", fontSize: "15px", fontWeight: "600",
                  fontFamily: "inherit", transition: "all 0.2s",
                }}>
                  {g === "youth" ? "🧑‍🤝‍🧑 NYM — Youth Group" : "🧒 NKM — Kids Ministry"}
                </button>
              ))}
            </div>
            <div style={{ background: "#ffffff0d", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "3px", color: selected.theme.color, textTransform: "uppercase", marginBottom: "8px" }}>
                Lesson Focus
              </div>
              <p style={{ margin: 0, fontSize: "15px", lineHeight: "1.7", color: "#dde8dd" }}>
                {selectedGroup === "youth" ? selected.theme.youthLesson : selected.theme.kidsLesson}
              </p>
            </div>
            <div style={{ background: "#ffffff0d", borderRadius: "12px", padding: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "3px", color: selected.theme.color, textTransform: "uppercase", marginBottom: "12px" }}>
                Discussion Questions
              </div>
              {selected.theme.discussion.map((q, i) => (
                <div key={i} style={{
                  display: "flex", gap: "12px", alignItems: "flex-start",
                  marginBottom: "12px", padding: "10px 12px",
                  background: `${selected.theme.color}11`, borderRadius: "8px",
                  borderLeft: `3px solid ${selected.theme.color}55`,
                }}>
                  <span style={{ color: selected.theme.color, fontWeight: "700", minWidth: "20px" }}>{i + 1}.</span>
                  <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#dde8dd" }}>{q}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "themes" && (
          <div>
            <p style={{ color: "#a0b8a0", fontSize: "14px", marginBottom: "20px", textAlign: "center" }}>
              All 7 themes — tap to expand
            </p>
            {themes.map((theme) => (
              <div key={theme.id} style={{ marginBottom: "12px" }}>
                <div onClick={() => setExpandedTheme(expandedTheme === theme.id ? null : theme.id)} style={{
                  background: expandedTheme === theme.id ? `${theme.color}33` : `${theme.color}11`,
                  border: `1.5px solid ${theme.color}${expandedTheme === theme.id ? "cc" : "44"}`,
                  borderRadius: expandedTheme === theme.id ? "12px 12px 0 0" : "12px",
                  padding: "16px 20px", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "14px",
                }}>
                  <span style={{ fontSize: "28px" }}>{theme.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "700", fontSize: "17px", color: theme.color }}>{theme.name}</div>
                    <div style={{ fontSize: "12px", color: "#778", marginTop: "2px", fontStyle: "italic" }}>
                      {theme.scripture.split("—")[0].trim()}
                    </div>
                  </div>
                  <span style={{ color: theme.color, fontSize: "18px" }}>{expandedTheme === theme.id ? "▲" : "▼"}</span>
                </div>
                {expandedTheme === theme.id && (
                  <div style={{
                    background: "#ffffff08", border: `1.5px solid ${theme.color}44`,
                    borderTop: "none", borderRadius: "0 0 12px 12px", padding: "20px",
                  }}>
                    <div style={{ fontStyle: "italic", color: "#a0c0a0", fontSize: "13px", marginBottom: "16px", borderLeft: `3px solid ${theme.color}`, paddingLeft: "10px" }}>
                      {theme.scripture}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                      {[["🧑‍🤝‍🧑 NYM Lesson", theme.youthLesson], ["🧒 NKM Lesson", theme.kidsLesson]].map(([label, text]) => (
                        <div key={label} style={{ background: `${theme.color}11`, borderRadius: "8px", padding: "12px" }}>
                          <div style={{ fontSize: "11px", color: theme.color, fontWeight: "700", marginBottom: "6px" }}>{label}</div>
                          <div style={{ fontSize: "13px", color: "#dde", lineHeight: "1.6" }}>{text}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: "11px", color: theme.color, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px" }}>Discussion Questions</div>
                    {theme.discussion.map((q, i) => (
                      <div key={i} style={{ fontSize: "13px", color: "#ccd", padding: "6px 10px", borderLeft: `2px solid ${theme.color}55`, marginBottom: "6px" }}>
                        {i + 1}. {q}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
