import type { AlertPost } from "@/types/tariff";

export const SAMPLE_ALERTS: AlertPost[] = [
  {
    id: "sample-eu-1",
    slug: "eu-removes-150-euro-customs-duty-exemption-for-parcels",
    title: "EU removes the €150 customs duty exemption for low-value parcels",
    region: "EU",
    category: "Duties",
    impactLevel: "high",
    effectiveDate: "2027-03-01",
    publishedAt: "2026-12-03T08:00:00Z",
    summary:
      "Direct-to-consumer parcels valued under €150 entering the EU will face standard customs duty assessment alongside VAT at checkout or border clearance.",
    atAGlance: {
      whatChanged:
        "Elimination of the €150 de minimis customs duty threshold on commercial parcels imported from third countries.",
      whoIsAffected:
        "E-commerce sellers, marketplaces, express carriers, and EU importers shipping low-value electronics, apparel, and consumer goods.",
    },
    sections: {
      whatChanged: [
        "Under the EU Customs Reform timetable, consignments with an intrinsic value below €150 will no longer enter duty-free. Every commercial parcel will require a tariff classification and applicable MFN or preferential duty calculation.",
        "Import One-Stop Shop (IOSS) workflows are expanding so platforms and sellers can collect both VAT and customs duty at checkout rather than leaving buyers with carrier collection fees at delivery.",
      ],
      whoIsAffected: [
        "Non-EU online retailers shipping D2C orders into EU member states, fulfillment centres using postal or express lanes, and marketplaces acting as deemed importers.",
        "Sectors most exposed include consumer electronics accessories, apparel, homeware, and small cosmetics consignments priced between €25 and €150.",
      ],
      inPractice: [
        "Landed cost models built on zero-duty small parcels will rise by 3% to 12% depending on the CN code, plus brokerage handling if duty is not prepaid.",
        "Checkout software and ERP item masters must store accurate 8-digit CN codes and country-of-origin data for every SKU before the effective date.",
      ],
      whatToDo: [
        "Audit your top 50 EU-bound SKUs under €150 and map each item to its current 8-digit Combined Nomenclature (CN) code.",
        "Confirm with your carrier or IOSS intermediary whether delivered-duty-paid (DDP) checkout calculation will be supported.",
        "Update EU storefront pricing and landed-cost disclosures at least 30 days ahead of go-live.",
      ],
    },
    hsCodes: ["8517.62", "6109.10", "3304.99"],
    officialSourceLinks: [
      {
        label: "Sample source: European Commission — EU Customs Reform overview",
        url: "https://taxation-customs.ec.europa.eu/customs-4/eu-customs-reform_en",
        authority: "European Commission",
        isPlaceholder: true,
      },
      {
        label: "Sample source: TARIC Consultation Portal",
        url: "https://ec.europa.eu/taxation_customs/dds2/taric/taric_consultation.jsp",
        authority: "EUR-Lex / TARIC",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-03T08:00:00Z",
  },
  {
    id: "sample-eu-2",
    slug: "eu-cbam-definitive-certificate-reporting-for-steel-fasteners",
    title: "EU tightens CBAM embedded-emissions verification for steel fasteners",
    region: "EU",
    category: "Customs procedures",
    impactLevel: "medium",
    effectiveDate: "2027-01-15",
    publishedAt: "2026-12-02T09:30:00Z",
    summary:
      "Authorised CBAM declarants importing iron and steel fasteners must file verified supplier emissions data rather than relying on transitional default values.",
    atAGlance: {
      whatChanged:
        "Mandatory accredited verification of supplier-level embedded emissions for covered iron and steel articles under CBAM.",
      whoIsAffected:
        "EU industrial importers, distributors of screws, bolts, and brackets, and customs representatives acting as indirect declarants.",
    },
    sections: {
      whatChanged: [
        "Importers bringing in covered CN chapter 73 iron and steel products can no longer rely broadly on default emission factors without risking higher benchmark surcharges.",
        "Declarants must maintain verified mill-level calculation sheets linked to each quarterly import ledger ahead of annual certificate surrender.",
      ],
      whoIsAffected: [
        "Machinery manufacturers, automotive aftermarket suppliers, and hardware wholesalers importing fasteners from non-EU mills.",
        "Small importers crossing the annual CBAM tonnage threshold who have not yet registered as Authorised CBAM Declarants.",
      ],
      inPractice: [
        "Suppliers that cannot provide accredited installation data may trigger higher default carbon-price liabilities on EU entry.",
        "Customs brokers will request your Authorised CBAM Declarant account number before lodging import declarations.",
      ],
      whatToDo: [
        "Confirm your Authorised CBAM Declarant registration status in the national CBAM registry.",
        "Send updated emissions data templates to non-EU steel and fastener mills and set a contractual cutoff date.",
        "Share your declarant reference with every customs broker clearing EU arrivals.",
      ],
    },
    hsCodes: ["7318.15", "7318.16", "7326.90"],
    officialSourceLinks: [
      {
        label: "Sample source: European Commission — CBAM Registry & Guidance",
        url: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en",
        authority: "European Commission",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-02T09:30:00Z",
  },
  {
    id: "sample-eu-3",
    slug: "eu-updates-combined-nomenclature-statistical-codes-for-battery-cells",
    title: "EU splits Combined Nomenclature codes for lithium-iron-phosphate cells",
    region: "EU",
    category: "Classification",
    impactLevel: "low",
    effectiveDate: "2027-01-01",
    publishedAt: "2026-11-28T10:00:00Z",
    summary:
      "Annual CN updates introduce dedicated subheadings for LFP battery cells. MFN duty rates stay unchanged, but outdated codes will trigger entry queries.",
    atAGlance: {
      whatChanged:
        "New 8-digit CN statistical subheadings separating LFP cells from other lithium-ion chemistries.",
      whoIsAffected:
        "Energy storage integrators, e-mobility brands, and customs brokers clearing battery modules into the EU.",
    },
    sections: {
      whatChanged: [
        "The annual update to Annex I of the EU Combined Nomenclature breaks out lithium-iron-phosphate (LFP) cells into dedicated statistical lines for trade and battery-passport monitoring.",
        "Headline third-country duty rates do not change, so landed duty spend stays flat once declarations use the new code.",
      ],
      whoIsAffected: [
        "Importers of solar storage packs, electric bicycles, and industrial power tools shipped into EU ports.",
      ],
      inPractice: [
        "Customs entry software rejecting retired 8-digit codes can delay container release by 24–48 hours during January peak.",
        "Existing Binding Tariff Information (BTI) rulings tied to retired codes should be checked for correlation tables.",
      ],
      whatToDo: [
        "Map affected SKUs in your ERP and broker standing instructions to the new 2027 CN codes.",
        "Review any active EU BTI decisions covering heading 8507.",
      ],
    },
    hsCodes: ["8507.60"],
    officialSourceLinks: [
      {
        label: "Sample source: EUR-Lex — Combined Nomenclature annual update",
        url: "https://eur-lex.europa.eu/",
        authority: "EUR-Lex",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-11-28T10:00:00Z",
  },
  {
    id: "sample-us-1",
    slug: "us-expands-section-301-tariff-review-on-industrial-semiconductors",
    title: "US expands Section 301 duty coverage on legacy industrial semiconductors",
    region: "US",
    category: "Trade remedies",
    impactLevel: "high",
    effectiveDate: "2027-02-01",
    publishedAt: "2026-12-03T11:15:00Z",
    summary:
      "Additional HTS subheadings covering mature-node control boards and power modules face a 25% supplementary duty unless covered by an active exclusion.",
    atAGlance: {
      whatChanged:
        "Expansion of supplementary Section 301 tariffs to additional power-control and semiconductor assembly HTS lines.",
      whoIsAffected:
        "US electronics OEMs, industrial equipment importers, and contract manufacturers sourcing sub-assemblies from covered origins.",
    },
    sections: {
      whatChanged: [
        "The updated tariff schedule adds supplementary duties on specified mature-node semiconductor modules and populated industrial control boards entered for consumption on or after the effective date.",
        "Goods entered into a Foreign-Trade Zone (FTZ) must be admitted under privileged foreign status unless specifically exempted.",
      ],
      whoIsAffected: [
        "Importers of factory automation controllers, HVAC inverters, and power supply assemblies.",
        "Companies relying on substantial-transformation claims in third countries without documented assembly records.",
      ],
      inPractice: [
        "A 25% ad valorem surcharge materially shifts margin on fixed-price OEM contracts and increases continuous customs bond sufficiency requirements.",
        "CBP is requesting bill-of-materials origin substantiation when shipments shift from covered origins to ASEAN assembly hubs.",
      ],
      whatToDo: [
        "Run your last 12 months of ACE entry data against the newly listed HTS subheadings to quantify annual duty exposure.",
        "Check whether your customs bond amount needs an upward adjustment with your surety.",
        "Verify origin documentation with tier-1 electronics suppliers before shipments depart.",
      ],
    },
    hsCodes: ["8542.31", "8504.40", "8537.10"],
    officialSourceLinks: [
      {
        label: "Sample source: Federal Register — Section 301 tariff notice",
        url: "https://www.federalregister.gov/",
        authority: "Federal Register",
        isPlaceholder: true,
      },
      {
        label: "Sample source: USITC Harmonized Tariff Schedule",
        url: "https://hts.usitc.gov/",
        authority: "USITC",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-03T11:15:00Z",
  },
  {
    id: "sample-us-2",
    slug: "us-cbp-adds-documentation-checks-for-apparel-de-minimis-entries",
    title: "US CBP adds documentation checks for apparel and textile entries",
    region: "US",
    category: "Customs procedures",
    impactLevel: "medium",
    effectiveDate: "2027-01-01",
    publishedAt: "2026-12-01T14:00:00Z",
    summary:
      "Enhanced Type 86 and informal entry filings for woven and knit apparel require full 10-digit HTSUS codes and named manufacturer identification.",
    atAGlance: {
      whatChanged:
        "Mandatory 10-digit HTSUS classification and manufacturer ID (MID) validation on apparel shipments cleared under expedited entry lanes.",
      whoIsAffected:
        "Apparel brands, D2C fashion merchants, express couriers, and US customs brokers clearing textile consignments.",
    },
    sections: {
      whatChanged: [
        "CBP is tightening data validation on apparel and textile entries to enforce forced-labor screening and accurate tariff classification.",
        "Vague commercial descriptions such as 'garments' or 'clothing sample' will be automatically rejected in ACE prior to cargo release.",
      ],
      whoIsAffected: [
        "Fashion and sportswear brands shipping parcels directly from overseas warehouses to US consumers.",
        "Customs brokers and freight forwarders filing consolidated air-cargo manifests.",
      ],
      inPractice: [
        "Missing fibre-content percentages or incomplete manufacturer addresses will hold shipments at port until corrected invoices are uploaded.",
        "Storage and exam fees accrue quickly when consolidated air bags are pulled for manual CBP inspection.",
      ],
      whatToDo: [
        "Standardise commercial invoice templates to include 10-digit HTSUS codes, exact fabric composition, and full factory MIDs.",
        "Test your broker's EDI feed for apparel SKUs before peak January replenishment.",
        "Keep cotton and synthetic supply-chain traceability files ready for CBP CF 28 requests.",
      ],
    },
    hsCodes: ["6104.62", "6203.42", "6110.20"],
    officialSourceLinks: [
      {
        label: "Sample source: US Customs and Border Protection — Trade guidance",
        url: "https://www.cbp.gov/trade",
        authority: "US Customs and Border Protection",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-01T14:00:00Z",
  },
  {
    id: "sample-us-3",
    slug: "us-opens-annual-tariff-rate-quota-window-for-specialty-dairy-imports",
    title: "US opens Q1 tariff-rate quota allocation window for specialty cheeses",
    region: "US",
    category: "Quotas",
    impactLevel: "medium",
    effectiveDate: "2027-01-10",
    publishedAt: "2026-11-30T16:20:00Z",
    summary:
      "In-quota duty rates apply on a first-come basis for non-licensed specialty dairy subheadings; over-quota entries face steep specific duties.",
    atAGlance: {
      whatChanged:
        "Opening of annual Q1 tariff-rate quota (TRQ) fill tracking for covered European and UK specialty dairy lines.",
      whoIsAffected:
        "Specialty food importers, gourmet distributors, and customs brokers handling perishable food entries.",
    },
    sections: {
      whatChanged: [
        "CBP's quota branch resets annual and quarterly tariff-rate quota counters at the start of the calendar period, allowing qualifying entries to clear at preferential in-quota duty rates.",
        "Once a quota nears 85% fill, CBP applies pro-rata allocation rules for entries presented during the opening moment.",
      ],
      whoIsAffected: [
        "Importers of aged cheeses and specialty dairy products entering East Coast ports from the EU and UK.",
      ],
      inPractice: [
        "Missing the opening presentation window can push a shipment into over-quota rates, adding more than $1.20/kg in unexpected duty.",
        "Brokers must confirm USDA dairy import licences where applicable before filing.",
      ],
      whatToDo: [
        "Coordinate vessel arrival and entry presentation timing with your customs broker ahead of the opening date.",
        "Verify active USDA dairy licence balances for licensed subheadings.",
      ],
    },
    hsCodes: ["0406.90"],
    officialSourceLinks: [
      {
        label: "Sample source: CBP Quota Bulletins",
        url: "https://www.cbp.gov/trade/quota",
        authority: "US Customs and Border Protection",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-11-30T16:20:00Z",
  },
  {
    id: "sample-uk-1",
    slug: "uk-tightens-sanctions-origin-evidence-for-processed-metal-goods",
    title: "UK tightens origin-evidence checks on third-country processed metal goods",
    region: "UK",
    category: "Sanctions",
    impactLevel: "high",
    effectiveDate: "2027-02-15",
    publishedAt: "2026-12-03T07:45:00Z",
    summary:
      "HMRC expands mandatory Mill Test Certificate checks at the UK border for iron and steel products processed in third countries.",
    atAGlance: {
      whatChanged:
        "Broader documentary proof required at import to demonstrate non-sanctioned melt-and-pour origin for processed steel articles.",
      whoIsAffected:
        "UK construction suppliers, engineering distributors, and freight forwarders clearing chapter 72 and 73 metal imports.",
    },
    sections: {
      whatChanged: [
        "UK Border Force and HMRC are expanding compliance checks on third-country processed iron and steel goods to verify that no prohibited origin feedstock was used upstream.",
        "Importers must hold Mill Test Certificates (MTCs) or equivalent supply-chain attestations at the time of customs declaration rather than assembling them post-clearance.",
      ],
      whoIsAffected: [
        "Importers of structural steel, tubing, machined flanges, and industrial enclosures routed through third-country processors.",
      ],
      inPractice: [
        "Consignments selected for documentary hold without an MTC on file can be detained at port or refused entry.",
        "Customs agents will require written confirmation of sanctions-origin compliance before submitting CDS declarations.",
      ],
      whatToDo: [
        "Require Mill Test Certificates as a mandatory shipping document in supplier purchase orders for chapters 72 and 73.",
        "Store origin evidence alongside each CDS Movement Reference Number for at least four years.",
        "Brief your UK customs broker on which document code to declare in CDS.",
      ],
    },
    hsCodes: ["7210.49", "7306.30", "7308.90"],
    officialSourceLinks: [
      {
        label: "Sample source: GOV.UK — Notice to Importers on trade sanctions",
        url: "https://www.gov.uk/guidance/import-controls",
        authority: "GOV.UK",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-03T07:45:00Z",
  },
  {
    id: "sample-uk-2",
    slug: "uk-updates-rules-of-origin-supplier-declarations-for-ev-components",
    title: "UK updates rules-of-origin supplier declarations for EV battery packs",
    region: "UK",
    category: "Rules of origin",
    impactLevel: "medium",
    effectiveDate: "2027-01-20",
    publishedAt: "2026-12-01T10:10:00Z",
    summary:
      "Exporters claiming zero-tariff preference under the UK-EU TCA must refresh long-term supplier declarations reflecting updated regional value content thresholds.",
    atAGlance: {
      whatChanged:
        "Updated supplier declaration documentation for electric vehicle battery assemblies claiming preferential UK-EU tariff treatment.",
      whoIsAffected:
        "UK automotive tier-1 suppliers, battery pack assemblers, and exporters issuing statements on origin for EU customers.",
    },
    sections: {
      whatChanged: [
        "Following scheduled phase-in milestones under the Trade and Cooperation Agreement (TCA), traders claiming zero-duty preference on battery packs and cells must verify that non-originating material caps remain within threshold.",
        "Long-term supplier declarations signed under earlier transitional wording should be renewed for 2027 shipments.",
      ],
      whoIsAffected: [
        "UK-based EV powertrain manufacturers and component exporters shipping regularly to EU assembly plants.",
      ],
      inPractice: [
        "An invalid statement on origin can expose the EU importer to retroactive MFN duty assessments during post-clearance audits.",
        "Finance and procurement teams need current bill-of-materials cost rollups before issuing new annual declarations.",
      ],
      whatToDo: [
        "Recalculate regional value content on affected battery SKUs using current 2027 supplier pricing.",
        "Collect refreshed long-term supplier declarations from UK and EU sub-tier vendors.",
        "Verify your REX / EORI reference formatting on invoice statements on origin.",
      ],
    },
    hsCodes: ["8507.60", "8708.99"],
    officialSourceLinks: [
      {
        label: "Sample source: GOV.UK — Claiming preferential rates of duty",
        url: "https://www.gov.uk/guidance/claiming-preferential-rates-of-duty-between-the-uk-and-eu",
        authority: "GOV.UK",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-12-01T10:10:00Z",
  },
  {
    id: "sample-uk-3",
    slug: "uk-updates-cosmetics-labelling-and-tariff-guidance-for-online-sellers",
    title: "UK updates labelling and tariff guidance for cosmetics sold online",
    region: "UK",
    category: "Customs procedures",
    impactLevel: "low",
    effectiveDate: "2026-12-15",
    publishedAt: "2026-11-26T09:00:00Z",
    summary:
      "Clarified UK Responsible Person address formatting on outer cartons and updated UK Global Tariff explanatory notes for skincare gift sets.",
    atAGlance: {
      whatChanged:
        "Clarified outer-pack Responsible Person labelling rules and classification guidance for mixed cosmetic gift sets.",
      whoIsAffected:
        "Beauty brands, cosmetics importers, and online marketplaces selling skincare sets into Great Britain.",
    },
    sections: {
      whatChanged: [
        "Updated guidance clarifies how mixed skincare and fragrance gift sets are classified under the UK Global Tariff when sold as a single retail SKU.",
        "Importers are reminded that the UK Responsible Person name and address must remain legible on outer retail packaging at border inspection.",
      ],
      whoIsAffected: [
        "D2C beauty brands and distributors importing seasonal gift bundles into Great Britain.",
      ],
      inPractice: [
        "Duty rates on individual cosmetic items remain unchanged, but misclassifying a mixed set can trigger minor post-clearance adjustments.",
        "Non-compliant outer cartons may require relabelling at a bonded warehouse before retail release.",
      ],
      whatToDo: [
        "Confirm your UK Responsible Person address appears clearly on outer cartons for upcoming replenishments.",
        "Check mixed gift-set commodity codes against the UK Global Tariff online lookup tool.",
      ],
    },
    hsCodes: ["3304.99", "3307.90"],
    officialSourceLinks: [
      {
        label: "Sample source: GOV.UK — UK Global Tariff tool",
        url: "https://www.trade-tariff.service.gov.uk/find_commodity",
        authority: "GOV.UK",
        isPlaceholder: true,
      },
    ],
    status: "published",
    isSample: true,
    createdBy: "TariffWire Editorial",
    updatedAt: "2026-11-26T09:00:00Z",
  },
];

export function getAlertBySlug(slug: string): AlertPost | undefined {
  return SAMPLE_ALERTS.find((alert) => alert.slug === slug && alert.status === "published");
}