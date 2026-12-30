/**
 * Everything the rent answers are allowed to say. Each fact comes from the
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
    id: "rent-cap",
    title: "How much rent can go up",
    text: "When a contract is renewed, the limit depends on how far the rent is below the average for similar homes in the official index. Up to 10% below: no increase. 11% to 20% below: up to 5%. 21% to 30% below: up to 10%. 31% to 40% below: up to 15%. More than 40% below: up to 20%. So no increase at renewal can be more than 20%.",
    source: "Decree No. 43 of 2013",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2013/Decree%20No.%20%2843%29%20of%202013%20Determining%20Rent%20Increase%20for%20Real%20Property.html",
  },
  {
    id: "rent-index",
    title: "Checking the official rental index",
    text: "The Dubai Land Department (DLD) has a free Rental Index page. For a home, enter the contract end date, the property type, the DEWA premise number and the current yearly rent. It is also in the Dubai REST app.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/rental-index-overview/rental-index/",
  },
  {
    id: "index-coverage",
    title: "What the Smart Rental Index covers",
    text: "The index covers all residential areas of Dubai, including free zones, but not the Dubai International Financial Centre (DIFC). It rates each building on things like quality, services and location, and is updated once a year. A landlord can ask the DLD to update a building's rating.",
    source: "DLD Smart Rental Index guide",
    url: "https://dubailand.gov.ae/media/thwlcxn4/smart_rental_index_en.pdf",
  },
  {
    id: "index-new-lease",
    title: "The index and new contracts",
    text: "For a new contract the index is only a guide, so landlord and tenant can agree any rent. The DLD says it becomes mandatory when the two sides disagree.",
    source: "Dubai Land Department FAQ",
    url: "https://dubailand.gov.ae/en/frequently-asked-questions/",
  },
  {
    id: "notice-period",
    title: "90 days' notice of a change",
    text: "Anyone who wants to change the contract at renewal, including the rent, must tell the other side at least 90 days before the contract ends. The two sides can agree on a different period, so check your contract.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "notice-form",
    title: "How notice must be given",
    text: "The law describes a notice as written, and sent through a Notary Public, by registered mail, by hand, or by another technological means the law accepts. It doesn't name WhatsApp or email.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "no-agreement",
    title: "If you can't agree on the rent",
    text: "Before the contract ends, both sides can agree new terms and a higher or lower rent. If they can't agree, the rental tribunal may set a fair rent.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "auto-renewal",
    title: "If the contract ends and nobody objects",
    text: "If the tenant stays after the contract ends and the landlord doesn't object, it renews on the same terms, for the same length or 1 year, whichever is shorter.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "eviction-expiry",
    title: "Being asked to leave when the contract ends",
    text: "The landlord can ask a tenant to leave at the end of the contract only for set reasons: to demolish or rebuild, for major repairs that can't be done with people living there, to live there themselves or move in a close relative, or to sell. They must give 12 months' notice with the reason, through a Notary Public or by registered mail.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "eviction-early",
    title: "Being asked to leave during the contract",
    text: "A landlord can seek eviction before the contract ends for reasons such as unpaid rent, subletting without permission, illegal use or damage. For unpaid rent, the tenant first gets 30 days to pay after a notice.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "own-use",
    title: "If the landlord wants to live there",
    text: "The landlord must show they have no suitable home of their own to use instead. After a tenant leaves for this reason, the landlord can't rent the home to someone else for at least 2 years. If they do, the tenant can ask the tribunal for compensation.",
    source: "Law No. 33 of 2008",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
  },
  {
    id: "sale",
    title: "If the home is sold",
    text: "A sale doesn't end the contract. A tenant with a fixed-term contract can stay until it ends, under the new owner.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "repairs",
    title: "Who pays for repairs",
    text: "The landlord is responsible for maintenance and for fixing faults that affect living there, unless the contract says otherwise.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "deposit",
    title: "Getting the deposit back",
    text: "The landlord can take a deposit and must return it, or what is left of it, when the contract ends. The tenant hands the home back as they got it, except for normal wear and tear.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "utilities",
    title: "If the landlord cuts water or power",
    text: "A landlord can't cut services or disturb the tenant's use of the home. The tenant can report it at the local police station and claim for losses at the tribunal.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "subletting",
    title: "Subletting",
    text: "A tenant can't sublet or pass on the contract without the landlord's written consent, unless the contract allows it.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "tenant-changes",
    title: "Changing the garden or home as a tenant",
    text: "A tenant can't make changes or do major work without the landlord's permission and any official licences needed. That includes the garden, so ask in writing first.",
    source: "Law No. 26 of 2007",
    url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.pdf",
  },
  {
    id: "dispute",
    title: "Taking a rent dispute to the tribunal",
    text: "Cases go to the Rental Disputes Center, which also offers an amicable settlement first. For a renewal case the DLD lists 3.5% of the yearly rent, with a minimum of AED 500 and a maximum of AED 20,000, plus small extra fees. If you settle, half of the basic fee is refunded. You need the Ejari contract and Emirates ID, and documents must be in Arabic or officially translated.",
    source: "Dubai Land Department",
    url: "https://dubailand.gov.ae/en/eservices/dispute-lawsuit-for-amicable-settlement",
  },
  {
    id: "garden-approval",
    title: "Permission to change the garden",
    text: "Villa communities have their own rules. In Emaar's The Valley, for example, major garden work needs the community manager's written approval first. That covers planting, irrigation, pergolas, pools and fences, and unapproved work can be removed at the resident's expense. Ask for your community's rules before you hire anyone.",
    source: "Emaar community rules, The Valley",
    url: "https://www.ecm.ae/wp-content/uploads/2026/01/Emaar-Master-Community-Rules-Villas-The-Valley.pdf",
  },
];
