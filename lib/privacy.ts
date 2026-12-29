/**
 * The privacy policy for Oragon's engine and SDKs, shown at /privacy.
 * Text only: `**bold**` and `` `code` `` are the marks the page understands.
 * Change the date with every change to the text.
 */
export const PRIVACY_EFFECTIVE = "29 December 2026";

export type PolicyBlock =
  | { kind: "h2"; text: string }
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

export const PRIVACY_POLICY: PolicyBlock[] = [
  {
    "kind": "p",
    "text": "**Who we are:** Oragon Labs, 220 E 23rd St, New York, NY, USA. The person in charge of personal information is our Privacy Officer: hello@oragonlabs.com."
  },
  {
    "kind": "p",
    "text": "This policy covers Oragon's engine and SDKs, on the free tier and on paid plans."
  },
  {
    "kind": "h2",
    "text": "In short"
  },
  {
    "kind": "list",
    "items": [
      "The engine sends us usage counts. We ask before we gather any.",
      "**We do not collect, read or use your prompts, the answers, your documents, your audio or your transcripts. They are never sent to us and never train any model.**",
      "We do not sell your data or share it for advertising.",
      "You can stop at any time, and ask for a copy or for its deletion."
    ]
  },
  {
    "kind": "h2",
    "text": "What we gather on the free tier"
  },
  {
    "kind": "table",
    "head": [
      "What",
      "Why",
      "Basis (EU, UK, Nigeria)"
    ],
    "rows": [
      [
        "A one-way hash of your machine ID, never the ID itself",
        "To count each computer once and apply the free limits",
        "Providing the free tier under its terms"
      ],
      [
        "Chat requests and tokens; minutes of speech and words transcribed; how much free use is left",
        "To apply the free limits",
        "Providing the free tier under its terms"
      ],
      [
        "Your account key, if you set one",
        "To connect the computer to your account",
        "Providing the free tier under its terms"
      ],
      [
        "A one-way hash of the network you first connect from, never the address itself",
        "To stop one network creating many free allowances",
        "Legitimate interest: preventing abuse"
      ],
      [
        "With an account: a one-way hash of the network your licence is renewed from, never the address",
        "To notice one licence used in many places",
        "Legitimate interest: preventing abuse"
      ],
      [
        "Random numbers for each usage record and check-in",
        "To count each check-in once",
        "Legitimate interest: preventing abuse"
      ],
      [
        "Requests and tokens for each Oragon catalogue model. A model file of your own is counted as \"own-model\", never by its name",
        "To know which models matter",
        "Legitimate interest: deciding what to support"
      ],
      [
        "Operating system and engine version",
        "To know what to support",
        "Legitimate interest: deciding what to support"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "A hash is not anonymous: it still tells one computer from another, so we treat it as personal information."
  },
  {
    "kind": "h2",
    "text": "What we gather on a paid plan"
  },
  {
    "kind": "table",
    "head": [
      "What",
      "Why",
      "Basis (EU, UK, Nigeria)"
    ],
    "rows": [
      [
        "Your licence key and a one-way hash of the machine ID",
        "To renew the licence on your machines",
        "Our contract with you"
      ],
      [
        "A one-way hash of the network your licence is renewed from, never the address",
        "To notice one licence used in many places",
        "Legitimate interest: preventing abuse"
      ],
      [
        "For each request: the time, the model's name, tokens, minutes or words, how it ended, its request ID, and the tenant name if your application sets one",
        "To apply your plan's limits, prepare invoices and show you your usage",
        "Our contract with you"
      ],
      [
        "The machine's hostname, and how busy the engine is: lanes, memory and cache use, waiting and response times, requests answered or turned away",
        "To show you which machine needs attention, and send you alerts",
        "Our contract with you"
      ],
      [
        "On plans with shared speech hours: also the operating system, engine version, and usage totals",
        "To share the plan's hours between your machines",
        "Our contract with you"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "Do not put people's names or other personal details in tenant names, request IDs or hostnames. A machine with a licence file and no licence key sends no records."
  },
  {
    "kind": "h2",
    "text": "Accounts and email"
  },
  {
    "kind": "p",
    "text": "Your account holds what you gave at sign-up. We show your usage to you and to the staff who run the service, and may contact you about your limits, your plan or a problem with it. **Plan offers by email are sent only if you said yes to them**, and you can turn them off in your dashboard."
  },
  {
    "kind": "h2",
    "text": "When it is sent"
  },
  {
    "kind": "p",
    "text": "Over HTTPS. Free tier: when the engine first starts, once more soon after the first chat, about once a week after that, and when free speech needs it. Paid plans: with the licence's renewal, about once a day, and when speech needs more of the plan's hours."
  },
  {
    "kind": "p",
    "text": "Like any website, our server sees the internet address a request comes from. We use it to limit abuse and keep only the one-way hash listed above. Our hosting provider may log the address itself."
  },
  {
    "kind": "h2",
    "text": "Your choice"
  },
  {
    "kind": "list",
    "items": [
      "We ask first. An account agrees once, at sign-up or when you next sign in, and that covers every computer that uses its key. Without an account, agree at the terminal or with `ORAGON_CHECKIN=1`. A yes at the terminal with your account's key in use is saved to your account, and it says so before you answer.",
      "Change your mind at any time with `ORAGON_CHECKIN=0`. Nothing more is sent, and the engine stops running on that computer, because we cannot apply its limits without the counts.",
      "With your own model server (`base_url=`) our SDK sends us no usage counts."
    ]
  },
  {
    "kind": "h2",
    "text": "Who holds it, and where"
  },
  {
    "kind": "p",
    "text": "These companies process it for us, on our instructions:"
  },
  {
    "kind": "table",
    "head": [
      "Provider",
      "What for"
    ],
    "rows": [
      [
        "Render",
        "Runs our server, in Frankfurt, Germany"
      ],
      [
        "Supabase",
        "Our database, in Frankfurt, Germany"
      ],
      [
        "Cloudflare",
        "Encrypted backups, and file downloads"
      ],
      [
        "GitHub",
        "Encrypted backups, for up to 7 days"
      ],
      [
        "Resend",
        "Sends our email"
      ],
      [
        "Stripe",
        "Card payments, for paid plans"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "So your information is likely to be handled outside your province or country, including in the EU and the United States. We also give information to an authority where the law requires it."
  },
  {
    "kind": "h2",
    "text": "How long we keep it"
  },
  {
    "kind": "list",
    "items": [
      "**Free usage records:** while the free tier needs them. Some free limits count a computer's whole use, so its record stays until you ask us to delete it or it no longer serves that purpose.",
      "**Paid usage records and invoices:** while you are a customer, and after that as long as tax and accounting law requires.",
      "**Backups:** up to 30 days after something is deleted."
    ]
  },
  {
    "kind": "h2",
    "text": "What earlier versions sent"
  },
  {
    "kind": "p",
    "text": "Version 0.1.15 and earlier also sent whether the computer was a container, cloud or virtual machine, whether it had a battery, its number of processor cores, and how busy chat was. We no longer gather this. Our server discards it when an older version sends it, and we deleted what we held. We also used to keep the internet address of each licence renewal. We erased those too."
  },
  {
    "kind": "h2",
    "text": "Your rights"
  },
  {
    "kind": "p",
    "text": "Wherever you live, you can ask us for a copy of what we hold about you, to correct it, to delete it, to move it, or to stop a use you object to. Write to hello@oragonlabs.com. We answer within 30 days, and it is free. For a computer with no account, send the hashed ID that `python -m oragon fingerprint` prints: it is the only way we can find the record."
  },
  {
    "kind": "p",
    "text": "If you are not satisfied, you can complain to your regulator: in Canada, the Office of the Privacy Commissioner, or in Quebec the Commission d'accès à l'information; in the EU, your national data protection authority; in the UK, the Information Commissioner's Office; in Nigeria, the Nigeria Data Protection Commission."
  },
  {
    "kind": "h2",
    "text": "Other things to know"
  },
  {
    "kind": "list",
    "items": [
      "**Safety.** Reports are signed and sent over HTTPS, and backups are encrypted. If a breach puts you at real risk, we tell you and the regulator.",
      "**Children.** Oragon is a tool for developers and businesses, not for children.",
      "**Tracking.** The engine does not track you across websites, so it does not respond to browser \"Do Not Track\" signals.",
      "**Changes.** We post changes here with a new date. If we gather more, or use it for more, the engine asks for your agreement again."
    ]
  }
];
