// The plugin's personal preferences, shown in the person's settings under "Tufte Markdown": where the style applies.

import { bool } from "@earendil-works/pi-roam/v1";
import { tuftePlugin } from "./plugin.ts";

/** Whether an agent's answers in a conversation are drawn in the Tufte style. */
export const InChat = tuftePlugin.preference<boolean>("in-chat", { version: 1, schema: bool(), default: true });

/** Whether Markdown documents are drawn in the Tufte style. */
export const InDocuments = tuftePlugin.preference<boolean>("in-documents", { version: 1, schema: bool(), default: true });
