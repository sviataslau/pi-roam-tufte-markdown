// The plugin's texts people read.

import { tuftePlugin } from "./plugin.ts";

export const messages = tuftePlugin.messages({
	en: {
		group: "Tufte Markdown",
		inChat: "In conversations",
		inChatLine: "An agent's answers are set in ET Book, with centred headings and quiet rules. Code keeps its own face.",
		inDocuments: "In documents",
		inDocumentsLine: "Markdown documents are set the same way.",
	},
	de: {
		group: "Tufte-Markdown",
		inChat: "In Unterhaltungen",
		inChatLine: "Die Antworten eines Agenten werden in ET Book gesetzt, mit zentrierten Überschriften und feinen Linien. Code behält seine eigene Schrift.",
		inDocuments: "In Dokumenten",
		inDocumentsLine: "Markdown-Dokumente werden ebenso gesetzt.",
	},
});
