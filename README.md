# SPGuides SPFx Samples

Free SharePoint Framework (SPFx) samples that go with the tutorials on **[SPGuides](https://www.spguides.com/)**.
Each folder in `samples/` is a complete, tested SPFx solution for one tutorial.

| Sample | Tutorial |
|---|---|
| [check-spfx-version](samples/check-spfx-version) | [How to Check SPFx Version (PowerShell script)](https://www.spguides.com/check-spfx-version/) |
| [spfx-development-best-practices](samples/spfx-development-best-practices) | [SPFx Development Best Practices (SPFx 1.24 + Heft)](https://www.spguides.com/spfx-development-best-practices/) |
| [spfx-calendar-web-part](samples/spfx-calendar-web-part) | [How to Create a Calendar Web Part in SPFx (FullCalendar + PnPjs)](https://www.spguides.com/spfx-calendar-web-part/) |
| [spfx-react-web-part-lifecycle](samples/spfx-react-web-part-lifecycle) | [SPFx React Web Part Lifecycle (SPFx 1.24, React 18)](https://www.spguides.com/spfx-react-web-part-lifecycle/) |
| [debug-spfx-in-production](samples/debug-spfx-in-production) | [How to Debug SPFx in Production (Source Maps, DevTools, Logging)](https://www.spguides.com/debug-spfx-in-production/) |
| [debug-spfx-web-part-in-vs-code](samples/debug-spfx-web-part-in-vs-code) | [How to Debug an SPFx Web Part in Visual Studio Code](https://www.spguides.com/debug-spfx-web-part-in-vs-code/) |
| [create-a-form-using-spfx](samples/create-a-form-using-spfx) | [How to Create a Form Using SPFx](https://www.spguides.com/create-a-form-using-spfx/) |
| [call-external-api-spfx](samples/call-external-api-spfx) | [How to Call an External REST API in SPFx](https://www.spguides.com/call-external-api-spfx/) |
| [constants-file-in-spfx](samples/constants-file-in-spfx) | [Constants File in SPFx](https://www.spguides.com/constants-file-in-spfx/) |
| [retrieve-sharepoint-list-items-using-sharepoint-framework](samples/retrieve-sharepoint-list-items-using-sharepoint-framework) | [Display SharePoint List Items in SPFx Web Part (React)](https://www.spguides.com/retrieve-sharepoint-list-items-using-sharepoint-framework/) |
| [bind-sharepoint-list-items-to-spfx-fluent-ui-react-dropdown](samples/bind-sharepoint-list-items-to-spfx-fluent-ui-react-dropdown) | [Bind SharePoint List Items to SPFx Fluent UI Dropdown](https://www.spguides.com/bind-sharepoint-list-items-to-spfx-fluent-ui-react-dropdown/) |
| [spfx-dynamic-accordion-webpart-pnp-react-controls](samples/spfx-dynamic-accordion-webpart-pnp-react-controls) | [SharePoint Accordion Web Part with SPFx and PnP Controls](https://www.spguides.com/spfx-dynamic-accordion-webpart-pnp-react-controls/) |
| [spfx-error-check-your-network-connection](samples/spfx-error-check-your-network-connection) | [Couldn't Add This App. Check Your Network Connection Fix](https://www.spguides.com/spfx-error-check-your-network-connection/) |
| [create-modal-popup-in-spfx](samples/create-modal-popup-in-spfx) | [Create a Modal Popup in SPFx: Fluent UI and sp-dialog](https://www.spguides.com/create-modal-popup-in-spfx/) |
| [filter-sharepoint-list-items-spfx](samples/filter-sharepoint-list-items-spfx) | [Filter SharePoint List Items in SPFx: 5 Tested Methods](https://www.spguides.com/filter-sharepoint-list-items-spfx/) |
| [spfx-script-editor-web-part](samples/spfx-script-editor-web-part) | [Modern Script Editor Web Part for SharePoint Online (SPFx)](https://www.spguides.com/spfx-script-editor-web-part/) |
| [microsoft-graph-api-spfx](samples/microsoft-graph-api-spfx) | [Microsoft Graph API in SPFx with MSGraphClientV3](https://www.spguides.com/microsoft-graph-api-spfx/) |
| [display-current-user-name-in-spfx](samples/display-current-user-name-in-spfx) | [Display Current User Name in SPFx Web Part (3 Ways)](https://www.spguides.com/display-current-user-name-in-spfx/) |
| [pnp-sp-presets-all-has-no-exported-member-sp](samples/pnp-sp-presets-all-has-no-exported-member-sp) | [@pnp/sp/presets/all Has No Exported Member 'sp' - Fix](https://www.spguides.com/pnp-sp-presets-all-has-no-exported-member-sp/) |
| [spfx-application-customizer](samples/spfx-application-customizer) | [SPFx Application Customizer: Header and Footer Example](https://www.spguides.com/spfx-application-customizer/) |
| [spfx-send-email-using-pnpjs](samples/spfx-send-email-using-pnpjs) | [Send Email in SPFx: Microsoft Graph sendMail and PnPjs](https://www.spguides.com/spfx-send-email-using-pnpjs/) |
| [pnp-reusable-components-in-spfx](samples/pnp-reusable-components-in-spfx) | [PnP Reusable Controls in SPFx (PeoplePicker, ListItemPicker, Property Pane)](https://www.spguides.com/pnp-reusable-components-in-spfx/) |
| [nvs-vs-nvm-spfx](samples/nvs-vs-nvm-spfx) | [NVS vs NVM for SPFx Development on Windows (Test-SpfxNode.ps1)](https://www.spguides.com/nvs-vs-nvm-spfx/) |
| [upgrade-spfx-for-node-22-lts-support](samples/upgrade-spfx-for-node-22-lts-support) | [How to Upgrade SPFx for Node 22 LTS Support (SPFx 1.20 to 1.24.2)](https://www.spguides.com/upgrade-spfx-for-node-22-lts-support/) |

More solutions (Power Apps, Power Automate, SPFx): [spguides.com/power-platform-spfx-solutions](https://www.spguides.com/power-platform-spfx-solutions/)

## How to use a sample

1. Download the repository (**Code > Download ZIP**) or clone it, then open the sample folder in VS Code.
2. Use Node.js 22 LTS and run `npm install` (node_modules is not included, so the download stays small).
3. Replace `{tenantDomain}` in `config/serve.json` with your own tenant, then run `heft start`.
4. Ready-to-install `.sppkg` packages are attached to the [Releases](../../releases) page.

All samples use the current SPFx toolchain (Heft), not gulp.

## License

MIT - see [LICENSE](LICENSE). Samples are provided as-is, with no warranty.
