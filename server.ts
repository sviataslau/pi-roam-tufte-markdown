// The plugin's server side: it declares the plugin's preferences, so each person's values are kept for them.

import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { InChat, InDocuments } from "./preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [InChat, InDocuments]);
});
