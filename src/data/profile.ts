// Everything shown on the site comes from this file.
// Any section left empty ("" or []) is hidden, along with its link in the header.

export interface Link {
	label: string; // e.g. "GitHub"
	href: string; // e.g. "https://github.com/your-username" or "mailto:you@example.com"
}

export interface Experience {
	role: string; // e.g. "Software Engineer"
	org: string; // company or organization
	start: string; // free text, e.g. "Jun 2024"
	end?: string; // leave out for a current role ("Present" is shown)
	location?: string;
	highlights?: string[]; // short bullet points
}

export interface Project {
	name: string;
	description: string;
	href?: string; // live link
	repo?: string; // source link
	tags?: string[]; // e.g. ["TypeScript", "Cloudflare Workers"]
}

export interface Education {
	school: string;
	credential: string; // e.g. "B.S. Management Information Systems"
	start?: string;
	end?: string;
	notes?: string;
}

export interface SkillGroup {
	group: string; // e.g. "Languages"
	items: string[];
}

export interface Profile {
	name: string;
	headline: string; // one line under your name, e.g. "Software engineer"
	location: string;
	summary: string; // a short paragraph about you
	resumeUrl: string; // e.g. "/resume.pdf" after adding the file to public/
	links: Link[];
	experience: Experience[];
	projects: Project[];
	education: Education[];
	skills: SkillGroup[];
}

export const profile: Profile = {
	name: "Kaushal Bhat",
	headline: "",
	location: "",
	summary: "",
	resumeUrl: "",
	links: [],
	experience: [],
	projects: [],
	education: [],
	skills: [],
};
