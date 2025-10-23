# YouTube Video Generator

> **Turn your ideas into full YouTube videos — automatically.**  
> Powered by **Gemini Flash**, **Gemini Nano Banana**, **Next.js**, and **Remotion**.

---

## 🧩 Overview

The **YouTube Story Video Generator** is an AI-powered full-stack web application that lets users create YouTube-style, narrated videos from simple prompts or ideas.

You enter a topic, and the app:
1. Generates a **storyboard + script** using Gemini.
2. Creates **scene-level image prompts** (or uses your uploaded visuals).
3. Lets you **edit each scene** (text, images, timing).
4. Renders a **final MP4 video** with subtitles, narration, and visuals — all in one click.

---

## ✨ Features

- 🧠 **AI Storyboard Generator** — Generate scripts, scenes, and timestamps via Gemini Flash / Nano Banana.
- 🖼️ **Image Integration** — Upload your own visuals or let AI suggest prompts.
- 🎙️ **Voiceover Support** — Record or upload narration audio.
- 🎬 **Video Rendering** — Powered by Remotion (React-based video rendering).
- 💾 **Persistent Projects** — Projects and scenes stored in PostgreSQL via Prisma ORM.
- 🔐 **JWT Auth** — Minimal and secure authentication system.
- 🐳 **Dockerized Setup** — Fully containerized with PostgreSQL + MinIO for reproducible environments.
- ⚡ **Modern UI** — Built with Next.js, Tailwind, shadcn/ui, and Zustand.

---

## 🧠 Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Frontend + Backend** | Next.js (App Router) | Unified full-stack React app |
| **Language** | TypeScript | Type-safe and scalable |
| **AI Provider** | Gemini Flash / Gemini Nano Banana | Script, scene, and prompt generation |
| **Video Rendering** | Remotion | React-based MP4 rendering |
| **Database** | PostgreSQL | Primary datastore |
| **ORM** | Prisma | Schema-first DB management |
| **Auth** | JWT + bcrypt | Simple user auth |
| **Storage** | Local FS / MinIO | File and media storage |
| **Styling** | Tailwind CSS + shadcn/ui | Clean, modern UI |
| **State Management** | Zustand | Lightweight project + scene state |
| **Containerization** | Docker + Docker Compose | Reproducible environment |

---

