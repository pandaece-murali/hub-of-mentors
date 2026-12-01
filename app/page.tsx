"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Mail,
  MessageCircleQuestion,
  Star,
  Users,
  Video,
} from "lucide-react";

const painPoints = [
  ["Concepts Not Clear?", "Bacche class mein samajh nahi pa rahe? Basics weak hone se aage ka sab mushkil lagta hai."],
  ["Syllabus Feels Overwhelming?", "Itna bada syllabus, itna kam time — parents aur students dono ke liye tension ka reason."],
  ["Exam Anxiety Taking Over?", "Exam ke naam se ghabra jaate hain? Confidence ki kami results pe directly asar karti hai."],
];

const benefits = [
  [GraduationCap, "Experienced Teachers", "Handpicked teachers with 5+ years experience jo har concept ko easy bana dein."],
  [Video, "Live Interactive Classes", "Real-time live classes — no recorded videos. Students can ask questions anytime."],
  [BookOpen, "Study Materials Included", "Notes, worksheets aur practice papers — sab kuch included, kuch alag se khareedna nahi padega."],
  [Users, "Personal Attention (1:1 & Group)", "Small batch sizes ensure har student ko individual attention mile — koi bhi peeche na rahe."],
  [MessageCircleQuestion, "Daily Doubt-Solving Sessions", "Roz dedicated doubt sessions — class ke baad bhi koi doubt ho toh turant solve hoga."],
] as const;

const steps = [
  ["01", "Book Free Demo", "Neeche form fill karo — sirf 30 seconds lagenge."],
  ["02", "Attend Live Class", "Humari team call karegi aur ek FREE live demo class schedule karegi."],
  ["03", "Start Your Journey", "Pasand aaye toh apna plan choose karo — no pressure, no commitment."],
];

const stats = [
  [Users, "1000+", "Students Tutored"],
  [GraduationCap, "Expert", "Tutors"],
  [BookOpen, "8th–12th", "Classes"],
  [Video, "100%", "Live Classes"],
] as const;

const testimonials = [
  ["Priya Sharma", "Mother of Class 10 Student, Delhi", "Meri beti pehle Maths se bohot darti thi. Hub of Mentors ke teachers ne usse itna personal attention diya ki ab woh confidently sawal solve karti hai. Best decision for my child!"],
  ["Rahul Verma", "Class 12 Student, Noida", "Physics ke concepts mujhe bilkul samajh nahi aate the. Yahan ke sir ne ek ek cheez itni achi tarah se explain ki — ab mera confidence level bilkul alag hai. Thank you HoM!"],
  ["Sunita Gupta", "Parent, Gurgaon", "Doubt solving sessions sabse achi cheez hai — mere bete ko koi bhi doubt ho, same day clear ho jaata hai. School mein bhi uski performance improve hui hai."],
  ["Anjali Singh", "Class 9 Student, Delhi", "Live classes bahut interactive hain — aisa lagta hi nahi ki online padh rahe hain. Teachers bahut friendly hain aur har cheez ache se samjhate hain."],
  ["Manaswi Bhadauria", "Class 12th Student", "Thanks to hubofmentors.com, I found the perfect mentor for my NEET exam preparations. Their great guidance and support helped me ace my exams!"],
  ["Yash Singh", "B.Tech 2nd Sem", "HubofMentors.com transformed my learning experience! Personalized tutors, flexible schedule, and comprehensive resources helped me excel in my engineering studies. Highly recommended!"],
  ["Aadvik Gaur", "Class 10th Student", "I can't thank hubofmentor.com enough for their incredible resources and dedicated mentors. They helped me overcome my academic challenges and boosted my confidence."],
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const result: unknown = await response.json();
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : `Submission failed (${response.status}).`;
        throw new Error(message);
      }
      setSubmitted(true);
      form.reset();
    } catch (submissionError) {
      if (submissionError instanceof TypeError) {
        setError("Unable to reach the server. Please check your connection and try again.");
      } else if (submissionError instanceof Error) {
        setError(submissionError.message);
      } else {
        setError("Submission failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <div
        className="announcement-bar"
        role="region"
        aria-label="Free demo classes for classes 8 to 12. Limited seats available. Book today."
      >
        <div className="announcement-track" aria-hidden="true">
          <div className="announcement-group">
            <span><strong>FREE DEMO CLASS</strong> for <strong>CLASSES 8–12</strong></span>
            <span><strong>LIMITED SEATS AVAILABLE</strong></span>
            <span><strong>BOOK YOUR DEMO TODAY</strong></span>
          </div>
          <div className="announcement-group">
            <span><strong>FREE DEMO CLASS</strong> for <strong>CLASSES 8–12</strong></span>
            <span><strong>LIMITED SEATS AVAILABLE</strong></span>
            <span><strong>BOOK YOUR DEMO TODAY</strong></span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Hub of Mentors home">
            <Image
              src="/hub-of-mentors-logo.jpeg"
              alt="Hub of Mentors"
              width={240}
              height={65}
              priority
            />
          </a>
          <nav aria-label="Main navigation">
            <a href="#benefits">Why Us</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <a className="header-cta" href="#lead-form">Book <span className="free-cta-word">FREE</span> Demo</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span>●</span> Live Classes for Classes 8–12</div>
            <h1>Exams Aa Rahe Hain — <span>Is Your Child Ready?</span></h1>
            <p>Class 8th se 12th tak ke students ke liye <strong className="free-highlight">FREE Demo Class</strong> — Expert teachers, live interactive classes, aur personal attention. Abhi book karo!</p>
            <a className="primary-cta" href="#lead-form">Book <span className="free-cta-word">FREE</span> Demo Class Now <ArrowRight size={20} /></a>
            <div className="urgency"><strong>🔥 Limited Seats Available</strong><span>— Book Today!</span></div>
            <div className="hero-study-image">
              <Image
                src="/online-learning-study-space.png"
                alt="Student attending a live online lesson from home"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>

          <div className="lead-card" id="lead-form">
            <div className="form-free-tag" aria-hidden="true"><span>FREE</span></div>
            <h2>Book Your <span className="lead-title-free">FREE</span> Demo Class Today</h2>
            <p className="lead-subtitle"><strong>🎯 Limited Seats Available</strong><span>— Abhi Register Karo!</span></p>
            {submitted ? (
              <div className="success-message" role="status">
                <CheckCircle size={42} />
                <p>🎉 Done! Humari team 24 hours mein aapko call karegi <strong className="free-highlight">FREE Demo Class</strong> confirm karne ke liye. Thank you for choosing Hub of Mentors!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input name="studentName" type="text" placeholder="Student ka naam" required />
                <input name="parentName" type="text" placeholder="Parent ka naam" required />
                <input name="mobile" type="tel" inputMode="tel" placeholder="WhatsApp number" pattern="[0-9 +()-]{10,15}" required />
                <div className="form-row">
                  <select name="grade" defaultValue="" required>
                    <option value="" disabled>Class / Grade</option>
                    {[8, 9, 10, 11, 12].map((grade) => <option key={grade} value={`${grade}th`}>{grade}th</option>)}
                  </select>
                  <input name="city" type="text" placeholder="Aapka city" required />
                </div>
                <select name="course" defaultValue="" required>
                  <option value="" disabled>Interested Course</option>
                  {["Maths", "Science", "English", "Social Science", "All Subjects", "Crash Course"].map((course) => <option key={course}>{course}</option>)}
                </select>
                {error && <p className="form-error">{error}</p>}
                <button type="submit" disabled={submitting}>{submitting ? "Submitting..." : <>Book My <span className="free-cta-word">FREE</span> Demo Class 🎯</>}</button>
              </form>
            )}
            <div className="trust-line">✅ No payment required · ✅ 100% <strong>FREE</strong> · ✅ Expert Teacher</div>
          </div>
        </div>
      </section>

      <section className="pain-section">
        <div className="container pain-grid">
          {painPoints.map(([title, description]) => (
            <article className="pain-card" key={title}>
              <div className="pain-icon">?</div>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="benefits">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">THE HUB ADVANTAGE</span>
            <h2>Why <span>Hub of Mentors?</span></h2>
            <p>Hum sirf padhate nahi — samjhate hain. Yahan har student ko milta hai personal attention aur expert guidance.</p>
          </div>
          <div className="benefits-grid">
            {benefits.map(([Icon, title, description]) => (
              <article className="benefit-card" key={title}>
                <div className="benefit-icon"><Icon size={27} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section steps-section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">YOUR JOURNEY STARTS HERE</span>
            <h2>Shuru Karna Hai <span>Bahut Easy!</span></h2>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description], index) => (
              <article className="step-card" key={number}>
                <div className="step-number">{number}</div>
                <h3>{title}</h3><p>{description}</p>
                {index < steps.length - 1 && <ArrowRight className="step-arrow" size={28} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map(([Icon, value, label]) => (
            <article className="stats-card" key={label}>
              <div className="stats-icon"><Icon size={20} aria-hidden="true" /></div>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section testimonials-section" id="reviews">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">STUDENT STORIES</span>
            <h2>Parents & Students <span>Love Hub of Mentors</span></h2>
          </div>
          <div className="testimonials-marquee">
            <div className="testimonials-track">
              {[...testimonials, ...testimonials].map(([name, role, quote], index) => (
                <article className="testimonial-card" key={`${name}-${index}`} aria-hidden={index >= testimonials.length}>
                  <div className="stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill="currentColor" />)}</div>
                  <blockquote>“{quote}”</blockquote>
                  <div className="testimonial-author"><div className="avatar">{name.split(" ").map((word) => word[0]).join("")}</div><div><strong>{name}</strong><span>{role}</span></div></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <strong className="footer-logo">Hub of Mentors</strong>
          <div className="footer-contact">
            <a href="mailto:info@hubofmentors.com"><Mail size={16} /> info@hubofmentors.com</a>
            <a className="footer-cta" href="#lead-form">
              <BookOpen size={16} />
              <span>Book FREE Demo</span>
              <ArrowRight size={16} />
            </a>
          </div>
          <p>© 2024 Hub of Mentors. All rights reserved.</p>
        </div>
      </footer>

      <a className="book-now-float" href="#lead-form" aria-label="Book a free demo class">
        <span>Book Now</span>
        <ArrowRight size={20} />
      </a>

      <div className="mobile-bar">
        <a href="#lead-form">Book FREE Demo <ArrowRight size={18} /></a>
      </div>
    </main>
  );
}
