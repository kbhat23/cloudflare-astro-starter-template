import { profile } from "./data/profile";

export const SITE_TITLE = profile.name;
export const SITE_DESCRIPTION = profile.headline
	? `${profile.name} · ${profile.headline}`
	: `Portfolio of ${profile.name}`;

// Sections in page order; a section only appears when it has content.
export const SECTIONS = [
	{ id: "about", label: "About", show: Boolean(profile.summary) },
	{ id: "experience", label: "Experience", show: profile.experience.length > 0 },
	{ id: "projects", label: "Projects", show: profile.projects.length > 0 },
	{ id: "education", label: "Education", show: profile.education.length > 0 },
	{ id: "skills", label: "Skills", show: profile.skills.length > 0 },
].filter((s) => s.show);
