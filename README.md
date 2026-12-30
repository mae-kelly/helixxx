def label(r):
    return notes[group(r)]["Label"] or group(r)
def matches(r):
    return [m.split("=", 1) for m in r["MatchedIDs"].split("; ") if "=" in m and any(c.isdigit() for c in m.split("=", 1)[1])]
root = os.path.commonpath([r["File"] for r in prof])
def where(r):
    parts = os.path.relpath(r["File"], root).split(os.sep)
    return f"{parts[0]}.zip > {'/'.join(parts[1:])}" if len(parts) > 1 else parts[0]
NAME = r"([A-Z][A-Za-z'-]+(?: [A-Z]\.)?(?: [A-Z][A-Za-z'-]+){1,2})"
LABEL = re.compile(r"(?i:\b(?:co-?borrower|borrower(?:\(s\))?|borrowed by|co-?buyer|buyer|applicant|customer name|account holder|debtor)\b)\s*[:-]?\s*" + NAME)
BAD = {"llc", "inc", "company", "bank", "finance", "financial", "services", "consent", "signature", "date", "name", "address", "information", "loan", "account", "lender", "creditor", "contract", "agreement", "total", "amount"}
def names_in(path):
    try:
        lines = [x.strip() for p in PdfReader(path).pages for x in (p.extract_text() or "").splitlines()]
    except Exception:
        return []
    found = LABEL.findall("\n".join(lines)) + [lines[i + 1] for i, x in enumerate(lines[:-1]) if "do not consent" in x.lower() and re.fullmatch(NAME, lines[i + 1])]
    return [n for n in found if not BAD & set(n.lower().split())]
names = {}
for g in [g for g in groups if g.startswith("Person")]:
    first_of_each = {r["Document"]: r["File"] for r in prof if group(r) == g and r["ReadAs"] == "PDF"}
    seen = collections.Counter(n for f in first_of_each.values() for n in names_in(f)).most_common(2)
    names[g] = notes[g]["Name"].strip() or " (also: ".join(n for n, c in seen) + (")" if len(seen) > 1 else "")
def elements(r):
    k, v = r["Kinds"], vals.get(r["File"], {})
    have = {"name": bool(names.get(group(r))), "mailing address": "Street address" in k,
            "email address": bool(v.get("Emails")) if v else "Email address" in k, "phone number": bool(v.get("Phones")) if v else "Phone number" in k,
            "income and employer information": "Income or employer" in k, "date of birth": bool(v.get("Birth date filled in")),
            "last four digits of Social Security number": "SSN last four" in k, "full Social Security number": "SSN number" in k or bool(v.get("Full SSN without dashes")),
            "loan or account number": bool(v.get("Account or loan number filled in")) or any(re.search(r"loan|account", t, re.I) for t, n in matches(r)),
            "bank account and routing number": bool(v.get("Bank account number filled in") or v.get("Routing number filled in"))}
    return [e for e in ORDER if have[e]], [e for e in ORDER if e in SPOTS and SPOTS[e] in k and not have[e]]
def sentence(xs):
    s = xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + ("," if len(xs) > 2 else "") + " and " + xs[-1] if xs else ""
    return s[:1].upper() + s[1:]
files, ids = [], {}
for r in prof:
    v, (found, blank) = vals.get(r["File"], {}), elements(r)
    for t, n in matches(r):
        note = "; check: round number, may be an amount" if re.search("document", t, re.I) and n.endswith("000") else ""
        ids.setdefault((n, t), [f"{t} (on the sheet){note}", label(r), set()])[2].add(r["File"])
    for n in [x for x in v.get("Account or loan numbers", "").split("; ") if x and not any(k[0] == x for k in ids)]:
        ids.setdefault((n, "found"), ["Account or loan number found in file (not on the sheet)", label(r), set()])[2].add(r["File"])
    extras = [f"Pictures on pages {v['Pages with pictures']}" if v.get("Pages with pictures") else ""] + [f"{c}: {v[c]}" for c in ("Attachments", "Comments", "Earlier saved versions") if v.get(c) not in (None, "", "0", "-1")]
    files.append({"Who / what": label(r), "Name": names.get(group(r), ""), "Zip > file": where(r),
                  "Named as / really is": f"{os.path.splitext(r['File'])[1] or '(none)'} / {'PDF' if r['ReadAs'] == 'PDF' else 'text'}",
                  "Copies": f"1 of {copies[r['Document']]} identical files" if copies[r["Document"]] > 1 else "Unique", "Pages": r["Pages"],
                  "Data elements found": sentence(found), "Fields left blank": sentence(blank), "IDs matched": "; ".join(f"{t}: {n}" for t, n in matches(r)),
                  "Account or loan numbers found": v.get("Account or loan numbers", ""), "Notes": "; ".join(x for x in extras if x), "Full path": r["File"]})
summary = []
for g in groups:
    rows, n = [r for r in prof if group(r) == g], notes[g]
    lab = n["Label"] or g
    found = [e for e in ORDER if any(e in elements(r)[0] for r in rows)]
    blank = [e for e in ORDER if any(e in elements(r)[1] for r in rows) and e not in found]
    exposed = []
    for e in found:
        where_e = [where(r) for r in rows if e in elements(r)[0]]
        exposed.append(e[:1].upper() + e[1:] + (f" (exposed in all {len(rows)} files)" if len(where_e) == len(rows) > 1 else f" (exposed in: {', '.join(where_e)})"))
    numbers = sorted({num for (num, kind), (t, w, fs) in ids.items() if w == lab and not re.search("document", t, re.I)})
    matched = collections.Counter(t.split(" (on the sheet)")[0] for (num, kind), (t, w, fs) in ids.items() if w == lab and "(on the sheet)" in t)
    summary.append({"Name of person affected": names.get(g, ""), "Files their information was exposed in": ", ".join(where(r) for r in rows) if found else "",
                    "Information exposed (and where)": "\n".join(exposed), "Times exposed across all files": sum(len(elements(r)[0]) for r in rows),
                    "Number of files": len(rows), "Who / what": lab, "What it is": n["What it is"], "Distinct documents": len({r["Document"] for r in rows}),
                    "Fields left blank": sentence(blank), "Identifying numbers": "; ".join(numbers), "IDs matched": "; ".join(f"{c} {t}" for t, c in matched.items()),
                    "State of residence": "" if names.get(g) else "n/a", "Still to confirm": n["Still to confirm"]})
idrows = [{"Number": num, "What it is": t, "Who / what": w, "Files it appears in": len(fs), "Example file": where({"File": sorted(fs)[0]})}
          for (num, kind), (t, w, fs) in sorted(ids.items(), key=lambda x: (x[1][1], x[1][0], x[0]))]

# Helix health app

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/kellymaeve11-8676s-projects/v0-helix-health-app)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/jyN8S5pDkJj)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/kellymaeve11-8676s-projects/v0-helix-health-app](https://vercel.com/kellymaeve11-8676s-projects/v0-helix-health-app)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/jyN8S5pDkJj](https://v0.app/chat/jyN8S5pDkJj)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
