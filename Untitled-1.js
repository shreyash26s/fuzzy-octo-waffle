// CleanCityApp.jsx
// Single-file React + Tailwind prototype for the "Clean City" website upload form
// - TailwindCSS required in the project
// - Framer Motion is used for the intro animation
// - To enable real backend storage (Firebase / server), follow the "Integrate backend" comments below

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function CleanCityApp() {
  const [showIntro, setShowIntro] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [locationText, setLocationText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef();

  // Handle file selection and preview
  function handleFile(e) {
    const f = e.target.files?.[0] ?? null;
    if (!f) return;
    setImageFile(f);
    const url = URL.createObjectURL(f);
    setImagePreview(url);
  }

  // Simple form validation
  function validate() {
    if (!imageFile) return "Please add a photo.";
    if (title.trim().length < 3) return "Title must be at least 3 characters.";
    if (description.trim().length < 8) return "Tell us more — at least 8 characters.";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) return alert(err);
    setSubmitting(true);

    // Example: submit form to a placeholder API endpoint
    // Replace with your backend (Firebase, Supabase, or a server) implementation
    try {
      const payload = new FormData();
      payload.append("photo", imageFile);
      payload.append("title", title);
      payload.append("description", description);
      payload.append("location", locationText);
      payload.append("reportedAt", new Date().toISOString());

      // If you have a server endpoint, POST the FormData there:
      // await fetch('/api/report', { method: 'POST', body: payload });

      // For demo we'll just log and fake a delay
      console.log("Submitting payload (demo):", { title, description, locationText, imageFile });
      await new Promise((r) => setTimeout(r, 900));

      alert("Report submitted (demo). Replace the client-side submit with your backend.)");
      // reset
      setImageFile(null);
      setImagePreview(null);
      setTitle("");
      setDescription("");
      setLocationText("");
      if (fileInputRef.current) fileInputRef.current.value = null;
    } catch (err) {
      console.error(err);
      alert("Submit failed — check console for details.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-slate-900 text-slate-50 flex items-center justify-center p-6">
      {showIntro ? (
        <motion.div
          initial={{ y: -200, scale: 0.8, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.9, type: "spring" }}
          className="w-full max-w-3xl bg-black/50 border border-white/10 rounded-2xl p-10 shadow-2xl backdrop-blur"
        >
          <div className="text-center">
            <motion.h1
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl font-extrabold tracking-tight mb-2"
            >
              CLEAN CITY
            </motion.h1>
            <p className="text-slate-300 mb-6">Report local cleanliness issues — upload a photo, describe the problem, and help improve your neighborhood.</p>
            <button
              onClick={() => setShowIntro(false)}
              className="px-6 py-3 bg-emerald-500 text-black rounded-lg font-semibold hover:brightness-105"
            >
              Get started
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-3xl bg-white/5 border border-white/8 rounded-2xl p-8 shadow-xl"
        >
          <div className="flex gap-6">
            <div className="w-1/2">
              <label className="block mb-2 text-slate-200 font-medium">Photo</label>

              <div className="border-dashed border-2 border-white/10 rounded-lg p-3 text-center">
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" className="mx-auto rounded-md max-h-64 object-contain" />
                ) : (
                  <div className="p-8">
                    <p className="text-slate-400">No photo yet</p>
                    <p className="text-xs text-slate-500 mt-2">Tip: clear close-up photo works best</p>
                  </div>
                )}

                <div className="mt-4 flex gap-2 justify-center">
                  <label className="cursor-pointer px-4 py-2 bg-emerald-600 rounded-md text-black font-medium">
                    Choose file
                    <input ref={fileInputRef} onChange={handleFile} type="file" accept="image/*" className="hidden" />
                  </label>
                  {imagePreview && (
                    <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = null; }} className="px-4 py-2 bg-red-600 rounded-md font-medium">Remove</button>
                  )}
                </div>
              </div>

              <div className="mt-3">
                <label className="block text-slate-200 font-medium mb-2">Location (optional)</label>
                <input value={locationText} onChange={(e) => setLocationText(e.target.value)} placeholder="Street / area / city" className="w-full rounded-md p-2 bg-white/5 border border-white/6" />
              </div>
            </div>

            <div className="w-1/2 flex flex-col">
              <label className="block mb-2 text-slate-200 font-medium">Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Short title (e.g. Overflowing dustbin)" className="w-full rounded-md p-2 bg-white/5 border border-white/6 mb-4" />

              <label className="block mb-2 text-slate-200 font-medium">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the issue and why it's a problem" rows={8} className="w-full rounded-md p-2 bg-white/5 border border-white/6 resize-y" />

              <div className="mt-4 flex gap-2 justify-end">
                <button type="button" onClick={() => setShowIntro(true)} className="px-4 py-2 rounded-md bg-white/6">Back</button>
                <button type="submit" disabled={submitting} className="px-4 py-2 rounded-md bg-emerald-500 text-black font-semibold">{submitting ? "Submitting..." : "Submit report"}</button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-slate-400 text-sm">
            This prototype sends data to a demo handler (client-side). To store reports permanently use a backend (see comments at top).
          </div>
        </motion.form>
      )}

      {/* -- Integration helpers (commented) -- */}
      {/*
        Integrate backend (brief options):
        1) Firebase Storage + Firestore
           - upload file to Firebase Storage, get downloadURL, then create a Firestore doc with title, description, location, imageURL, reportedAt
        2) Supabase (storage + table)
           - use supabase-js client, upload file to bucket, insert row in "reports"
        3) Server endpoint
           - POST FormData to your server which stores file (or forwards to cloud storage) and persists metadata

        Security note: Never put private API keys directly in client-side code. Use environment variables and server-side functions or restricted rules.
      */}
    </div>
  );
}
