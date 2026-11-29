# Utility Suite catalog

This catalog ports the 55 menu entries from the original Utility Suite prototype built by Jiwan and his brother. The Product Page and Travel Tipping both link to the catalog. Search by name or task, filter by category, or share an individual tool using its URL fragment. Browser Back returns to the previous view.

Run the existing development commands from the repository root. The app entry is `/` and the catalog entry is `/catalog/`. The existing Pages build emits the latter under `docs/app/catalog/`. Each tool loads when opened. PDF exports load their additional code on demand.

Travel Tipping handles explicit guest and private trip saves. Other catalog tools keep their settings in memory for the page session. The catalog does not send calculation inputs to analytics. The QR utility encodes content in the browser. The moon tracker starts with the browser timezone and requests location only when the user chooses Use GPS.

Standalone currency conversion uses the same dated rates and supported currency pairs as Travel Tipping. It sends only the currency pair to the rates service. The prototype’s crypto pricing is outside this version. Income tax presets retain the historical years shown in the tool.
