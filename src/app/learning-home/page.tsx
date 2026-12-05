"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { LearningArt } from "@/components/brand/LearningArt";
import { CoursePreviewCard } from "@/components/course/CoursePreviewCard";
import { Button } from "@/components/ui/Button";
import { courseCatalogue } from "@/data/course-catalogue";
import { useProgress } from "@/store/useProgress";
import "./learning-home.css";

const FEATURES = [
  { art: "cap", label: "Practice Courses", desc: "IELTS, TOEFL & B2", href: "/levels/band5-6" },
  { art: "table", label: "Full Mock Exams", desc: "Timed practice simulations", href: "/mock-exam" },
  { art: "spark", label: "Flashcards", desc: "430+ AWL cards", href: "/flashcards" },
  { art: "puzzle", label: "Practice Hub", desc: "50+ interactive trainers", href: "/practice" },
] as const;

export default function Home() {
  const { getLevelProgress, getTotalXP, streak, isLessonDone } = useProgress();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const xp = ready ? getTotalXP() : 0;

  return (
    <div className="camp-home">
      <section className="camp-home-intro" aria-labelledby="home-heading">
        <div className="camp-home-intro-copy">
          <h1 id="home-heading">Your path from IELTS Band 4 to 8+</h1>
          <p className="camp-home-lead">Short lessons, real practice and timed mock exams. Pick up where you are today.</p>
          <div className="camp-home-actions">
            <Link href="/dashboard">
              <Button size="lg">{xp > 0 ? "Continue Learning" : "Start Learning"}<ArrowRight className="w-4 h-4" /></Button>
            </Link>
            <Link href="/levels/band4-5"><Button variant="secondary" size="lg">Browse Courses</Button></Link>
          </div>
          {xp > 0 && <p className="camp-home-stats"><strong>{xp}</strong> XP, <strong>{streak}</strong> day streak</p>}
        </div>
        <Image className="camp-home-fox" src="/media/brand/englishcamp-mascot-256.png" alt="" width={256} height={256} priority unoptimized />
      </section>

      <nav className="camp-home-tools" aria-label="Study tools">
        {FEATURES.map((f) => (
          <Link key={f.label} href={f.href} className="camp-home-tool">
            <LearningArt name={f.art} size={26} />
            <span className="camp-home-tool-text"><strong>{f.label}</strong><small>{f.desc}</small></span>
            <ChevronRight aria-hidden="true" size={16} />
          </Link>
        ))}
      </nav>

      <section className="camp-home-courses" aria-labelledby="home-courses-heading">
        <header>
          <div>
            <h2 id="home-courses-heading">Test Practice Courses</h2>
            <p>Structured preparation courses with practice materials designed for IELTS Academic, IELTS General, TOEFL iBT, and Cambridge B2 First.</p>
          </div>
          <Link href="/mock-exam" className="camp-home-more">Full Mock Exam Simulations <ArrowRight aria-hidden="true" size={15} /></Link>
        </header>
        <div className="camp-course-grid camp-home-course-grid">
          {courseCatalogue.map(course => <CoursePreviewCard key={course.id} course={course} progress={ready ? getLevelProgress(course.id, course.lessons.length, isLessonDone, course.lessons.map(l => l.id)) : 0} best={0} expanded />)}
        </div>
      </section>
    </div>
  );
}
