# SPGuides SPFx Samples

Free SharePoint Framework (SPFx) samples that go with the tutorials on **[SPGuides](https://www.spguides.com/)**.
Each folder in `samples/` is a complete, tested SPFx solution for one tutorial.

| Sample | Tutorial |
|---|---|
| [create-a-form-using-spfx](samples/create-a-form-using-spfx) | [How to Create a Form Using SPFx](https://www.spguides.com/create-a-form-using-spfx/) |
| [call-external-api-spfx](samples/call-external-api-spfx) | [How to Call an External REST API in SPFx](https://www.spguides.com/call-external-api-spfx/) |
| [constants-file-in-spfx](samples/constants-file-in-spfx) | [Constants File in SPFx](https://www.spguides.com/constants-file-in-spfx/) |

More solutions (Power Apps, Power Automate, SPFx): [spguides.com/power-platform-spfx-solutions](https://www.spguides.com/power-platform-spfx-solutions/)

## How to use a sample

1. Download the repository (**Code > Download ZIP**) or clone it, then open the sample folder in VS Code.
2. Use Node.js 22 LTS and run `npm install` (node_modules is not included, so the download stays small).
3. Replace `{tenantDomain}` in `config/serve.json` with your own tenant, then run `heft start`.
4. Ready-to-install `.sppkg` packages are attached to the [Releases](../../releases) page.

All samples use the current SPFx toolchain (Heft), not gulp.

## License

MIT - see [LICENSE](LICENSE). Samples are provided as-is, with no warranty.
