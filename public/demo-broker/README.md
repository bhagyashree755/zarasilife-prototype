# Broker listings demo

A static page a freelancer can show a Pune broker: searchable flats for rent and sale, instead of WhatsApp statuses that disappear after 24 hours.

Published with the rest of this repo at:

**https://bhagyashree755.github.io/zarasilife-prototype/demo-broker/**

Locally, after `npm run dev`:

**http://localhost:5173/zarasilife-prototype/demo-broker/**

Use the trailing slash. Styles and scripts are relative (`styles.css`, `app.js`), so they load under the GitHub Pages prefix. Vite copies this folder from `public/` into `dist/` unchanged. The React app is not involved.

The page sends `noindex, nofollow`.

## Change the phone number and the channel

Open `listings.js`. The `BROKER` object at the top is the only place the chat number lives.

| Field | What to put |
| --- | --- |
| `whatsappNumber` | Country code + number, digits only. The demo uses `919999999999`. |
| `whatsappChannelUrl` | The broker's WhatsApp Channel link. |
| `sheetCsvUrl` | A published Google Sheet CSV link, or `""` to keep using the array below it. |

Every **Chat on WhatsApp** and **Send on WhatsApp** button uses `whatsappNumber`. The message names the flat, for example: `Hi, I'm interested in the 2 BHK for sale at DP Road, Kothrud (ID JG-104). Is it still available?`

Do not put a real client's personal number in this public repo until they ask you to.

## Edit listings by hand

The `LISTINGS` array in `listings.js` is the demo inventory. Each object uses the same fields:

- `intent`: `rent` or `sale` (the Buy filter shows `sale`)
- `bhk`: `1`, `2`, `3`, `4`… (4 and above match **4+**)
- `locality`: the area filter (Baner, Aundh, Bavdhan, Karve Nagar, Kothrud, Pashan, Warje)
- `place`: the short line in the WhatsApp message
- `address`: the full line on the card
- `sqft`, `floor`, `totalFloors`: numbers, or `null` when the post didn't say
- `areaType`: `built-up`, `carpet`, or `""`
- `furnishing`: `unfurnished`, `semi`, `furnished`, or `""`
- `parking`, `lift`: short text, or `""`
- `priceInr`: rupees. Monthly rent, or the full sale price. `null` shows **Rent on request** or **Price on request**
- `depositInr`: rupees, or `null`
- `negotiable`: `true` or `false`
- `postedAt`: `YYYY-MM-DD`. The page turns this into “Posted X days ago”. A date from today or the previous two days gets a **New** badge
- `sample`: `true` shows the **Sample** tag. The four flats taken from real posts are `false`
- `highlights`: a list of short extras
- `note`: one sentence, or `""`

## Use a Google Sheet instead

1. Create a sheet whose first row is exactly:

```text
id,intent,bhk,locality,place,address,sqft,areaType,floor,totalFloors,furnishing,parking,lift,priceInr,depositInr,negotiable,postedAt,sample,highlights,note
```

2. One listing per row. Example:

```text
JG-104,sale,2,Kothrud,"DP Road, Kothrud","Near Eklavya College, DP Road, Kothrud, Pune",861,built-up,1,12,furnished,Reserved covered car parking,Available with backup,13000000,,true,2026-12-14,false,Near Eklavya College,
```

3. **File → Share → Publish to web**, choose the sheet, and pick **Comma-separated values (.csv)**.
4. Paste the link into `sheetCsvUrl` and reload.

`highlights` in a cell are separated with `|` (for example `Modular kitchen|Balcony`).

Prices are rupees (`18000`, `13000000`). You can also write `2.21 Cr` or `76 Lakh`. Leave the cell blank, or write `on request`, when the post had no price. `postedAt` should be `YYYY-MM-DD`. A date like `14/12/2026` is also accepted. `sample` and `negotiable` are `true` or `false`.

If `sheetCsvUrl` is blank, the fetch fails, or the sheet has no usable rows, the page keeps showing `LISTINGS`. A short note appears when a sheet was configured but could not be read. The loader is `loadListings` in `sheet.js`.

Google's published CSV sometimes blocks a browser fetch (no CORS header). When that happens the built-in list is the fallback. Host the CSV somewhere that allows a GET from this page, or keep editing `listings.js`.

## Filters in the link

The hash is the filter state, so a view can be forwarded:

```text
https://bhagyashree755.github.io/zarasilife-prototype/demo-broker/#for=rent&area=Kothrud&bhk=1
```

`for` is `rent` or `buy`. `bhk` is `1`, `2`, `3`, or `4plus`. `sort` is `newest`, `price-low`, or `price-high`. `id` opens one flat (`id=JG-104`). **Share** copies that link. If the phone has no share sheet, the link is copied instead.
