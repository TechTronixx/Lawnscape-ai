/**
 * Everything the buying guide is allowed to say. Each fact was read on the
 * official page it links to. Update CHECKED_ON in api.ts when you re-check them.
 */
export interface Fact {
  id: string;
  title: string;
  text: string;
  source: string;
  url: string;
}

export const FACTS: Fact[] = [
  {
    id: "who-can-buy",
    title: "Who can buy",
    text: "Foreigners can buy freehold property in Dubai in areas set aside for that purpose, whether or not they live in the UAE. They can also hold usufruct or leasehold rights for up to 99 years. There is no age limit. The Dubai Land Department (DLD) issues the title deed.",
    source: "UAE government portal",
    url: "https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae",
  },
  {
    id: "ready-fees",
    title: "Fees for a ready property",
    text: "The DLD lists a sale fee of 2% of the price for the buyer and 2% for the seller, 4% in total. Buyer and seller can agree who pays, so check your contract. It also lists AED 250 for the title deed, AED 250 for villas and apartments, AED 20 in small government fees, and a service partner fee of AED 4,000 plus VAT, or AED 2,000 plus VAT if the price is under AED 500,000.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/property-sale-registration/",
  },
  {
    id: "ready-steps",
    title: "Transferring a ready property",
    text: "The sale is registered at a Real Estate Registration Trustee centre. Bring an Emirates ID, or a valid passport if you don't live in the UAE. In freehold areas the seller's side needs an electronic no objection certificate (NOC) from the developer. The DLD gives 20 minutes as the service time at the centre.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/property-sale-registration/",
  },
  {
    id: "off-plan-registration",
    title: "Registering an off-plan purchase",
    text: "Off-plan means buying before the building is finished. The contract must be registered in the provisional register, known as Oqood, within 90 days of signing. The DLD lists 2% of the price for the buyer and 2% for the seller, plus AED 20 in small government fees. It also lists an AED 1,000 fee for developers that register through the Oqood portal.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/",
  },
  {
    id: "off-plan-protection",
    title: "Protection when buying off-plan",
    text: "A developer selling off-plan must open an escrow account for the project at an approved bank. Buyers' payments go into it and can only be used to build and finance that project. An off-plan sale that isn't registered is null and void. Before signing, check that the project is registered with RERA, the escrow account details, how much is built and the expected completion date.",
    source: "DLD investor rights guide",
    url: "https://dubailand.gov.ae/media/wlzmuycr/know_your_rights.pdf",
  },
  {
    id: "defects",
    title: "Building defects",
    text: "The developer must repair structural defects for 10 years and minor defects for 1 year from the building's completion certificate.",
    source: "DLD investor rights guide",
    url: "https://dubailand.gov.ae/media/wlzmuycr/know_your_rights.pdf",
  },
  {
    id: "missed-payments",
    title: "Missing off-plan payments",
    text: "If an off-plan buyer stops paying, the DLD gives them 30 days' written notice. After that the developer may cancel and keep part of the unit's value: up to 40% if the project is at least 60% complete, or up to 25% if work has started but is under 60% complete. Anything paid above that is refunded. Above 80% complete, the developer has other options too, including asking for the unit to be auctioned. The buyer can still go to court or arbitration.",
    source: "Dubai Law No. 19 of 2020",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20(19)%20of%202020%20Amending%20Law%20No.%20(13)%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf",
  },
  {
    id: "mortgage-limits",
    title: "How much you can borrow",
    text: "Central Bank limits for expatriates: up to 80% of the value for a first home of AED 5 million or less, up to 70% above AED 5 million, and up to 60% for a second home or investment property. Off-plan is capped at 50% for everyone. The longest mortgage is 25 years, and total debt payments can't pass 50% of income. These are maximums, so a bank can offer less. The rules don't give a separate limit for buyers living outside the UAE.",
    source: "Central Bank of the UAE",
    url: "https://rulebook.centralbank.ae/en/rulebook/article-3-important-ratios",
  },
  {
    id: "mortgage-fees",
    title: "Registering a mortgage",
    text: "The DLD lists 0.25% of the mortgage amount to register a mortgage, AED 250 for the title deed, and a service partner fee of AED 4,000 plus VAT. For an off-plan (provisional) sale the service partner fee is AED 5,000 plus VAT.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/",
  },
  {
    id: "golden-visa",
    title: "Golden visa through property",
    text: "The federal immigration authority (ICP) says you can apply if you own one or more UAE properties worth at least AED 2 million in total. It gives 10 years, and accepts off-plan units from approved developers and loans from approved local banks. A property below AED 2 million can be combined with others.",
    source: "ICP golden residency guide",
    url: "https://icp.gov.ae/en/services/uae-residency-system-guide/uae-golden-residency/",
  },
  {
    id: "golden-visa-conflict",
    title: "Official golden visa pages disagree",
    text: "Dubai's immigration office (GDRFA) describes a 5 year permit and says the first AED 2 million must not be financed by a loan, while the federal authority (ICP) says 10 years and allows loans. Ask GDRFA Dubai which rule applies to you before you buy for the visa, above all if you need a mortgage.",
    source: "GDRFA Dubai",
    url: "https://alsaada.gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8",
  },
  {
    id: "investor-visa",
    title: "2 year investor visa",
    text: "The DLD also handles a 2 year investor residence visa. A sole owner can apply whatever the property is worth. A joint owner's share must be worth at least AED 400,000. The DLD lists the fee as AED 10,212.50 for the investor.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/request-for-investor-visa/",
  },
  {
    id: "tax",
    title: "Tax on rent and resale",
    text: "A person's income from renting out or selling property isn't subject to UAE corporate tax, whatever the amount, as long as the activity doesn't run through a business licence or need one. Holiday-home letting that needs a licence can be taxed. This covers UAE tax only. Your home country may still tax you, so ask a tax adviser there.",
    source: "Federal Tax Authority guide",
    url: "https://tax.gov.ae/Datafolder/Files/Pdf/2024/Real-Estate-Investment-for-natural-persons-22-10-2024.pdf",
  },
  {
    id: "holiday-homes",
    title: "Short-term letting",
    text: "You need a Dubai Holiday Homes permit before you list an apartment or villa for holiday stays.",
    source: "Dubai Department of Economy and Tourism",
    url: "https://www.dubaidet.gov.ae/en/our-services/for-consumers-and-students/apply-for-a-holiday-home-permit",
  },
  {
    id: "service-charges",
    title: "Service charges",
    text: "Owners in shared communities pay yearly service charges, which RERA reviews and approves. You can look up a project's approved charge in the DLD's Service Charge Index before you buy.",
    source: "DLD Service Charge Index",
    url: "https://dubailand.gov.ae/en/eservices/service-charge-index-overview",
  },
  {
    id: "brokers",
    title: "Checking an agent",
    text: "Only deal with brokers registered with RERA. They hold a RERA broker card, and you can look them up on the DLD website or in the Dubai REST app.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/frequently-asked-questions/",
  },
  {
    id: "garden-approval",
    title: "Permission to change the garden",
    text: "Villa communities have their own rules. In Emaar's The Valley, for example, major garden work needs the community manager's written approval first. That covers planting, irrigation, pergolas, pools and fences, and unapproved work can be removed at the resident's expense. Ask for your community's rules before you hire anyone.",
    source: "Emaar community rules, The Valley",
    url: "https://www.ecm.ae/wp-content/uploads/2026/01/Emaar-Master-Community-Rules-Villas-The-Valley.pdf",
  },
];
