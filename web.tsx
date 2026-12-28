// The Tufte Markdown plugin on the page: one stylesheet (`tufte.css`), switched per place by two attributes on the
// page's root, which follow the person's two preferences.

import { defineFacet, type Preference, Translations } from "@earendil-works/pi-roam/v1";
import { ErrorLine, pageHold, SwitchRow, useAction } from "@earendil-works/pi-roam/v1/web";
import { type PreferenceControlProps, preferenceView, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect } from "react";
import "./tufte.css";
import { messages } from "./messages.ts";
import { InChat, InDocuments } from "./preferences.ts";

export default defineFacet((_host, self) => {
	pageHold(self, TufteHold);
	preferenceView(self, {
		preference: InChat,
		title: messages.message("inChat"),
		group: messages.message("group"),
		description: messages.message("inChatLine"),
		component: InChatRow,
	});
	preferenceView(self, {
		preference: InDocuments,
		title: messages.message("inDocuments"),
		group: messages.message("group"),
		description: messages.message("inDocumentsLine"),
		component: InDocumentsRow,
	});
	self.contribute(Translations, messages.translations);
});

/** Writes where the style applies onto the page's root (`data-tufte`: `chat`, `documents`, both or neither). */
function TufteHold() {
	const [chat] = usePreference(InChat);
	const [documents] = usePreference(InDocuments);
	useLayoutEffect(() => {
		const root = document.documentElement;
		const places = [chat ? "chat" : "", documents ? "documents" : ""].filter((place) => place !== "").join(" ");
		if (places === "") delete root.dataset.tufte;
		else root.dataset.tufte = places;
		return () => {
			delete root.dataset.tufte;
		};
	}, [chat, documents]);
	return null;
}

function Switch({ preference, label, description }: PreferenceControlProps & { readonly preference: Preference<boolean> }) {
	const [on, set] = usePreference(preference);
	const action = useAction();
	return (
		<>
			<SwitchRow
				checked={on}
				data={{ "data-preference-switch": preference.name }}
				description={description}
				disabled={action.pending}
				label={label}
				onChange={(next) => void action.run((ctx) => set(next, ctx))}
			/>
			<ErrorLine text={action.error} />
		</>
	);
}

function InChatRow(props: PreferenceControlProps) {
	return <Switch preference={InChat} {...props} />;
}

function InDocumentsRow(props: PreferenceControlProps) {
	return <Switch preference={InDocuments} {...props} />;
}
