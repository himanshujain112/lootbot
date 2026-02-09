# 🎮 LootBot — Epic Games & Steam Freebie Tracker

LootBot is a lightweight **Discord bot** that tracks **free games** on the **Epic Games Store** and **Steam**. It fetches real-time data using the **Game Deals & Freebies API** and posts clean, beautiful **embed cards** directly to your server.

Unlike fragile web scrapers that break when a site changes its layout, LootBot is built for **speed and reliability**, using a dedicated API running on **Cloudflare Edge** for sub‑50ms responses.

---

## ✨ Features

- 🔍 **Instant Lookup** — Check active free games instantly using `!loot`
- 🛒 **Epic Games Store** — Automatically tracks weekly free game rotations
- 🖼️ **Rich Embeds** — Game cover art, original price, and direct claim links
- ⚡ **Zero Scraping** — Powered by a clean JSON API (no IP bans, no HTML parsing)

---

## 📸 Screenshots

### Epic Games free game embed

<p align="center">
  <img src="assets/1.png" width="600" />
  <img src="assets/2.png" width="600" />
</p>

---

## 🚀 Prerequisites

Before you begin, make sure you have:

- **Node.js** `v16.9.0+`
- **Discord Bot Token** (from the Discord Developer Portal)
    - ⚠️ Ensure **Message Content Intent** is enabled

- **RapidAPI Key** for the **Game Deals & Freebies API**

👉 Get your free API key from RapidAPI

---

## 🛠️ Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/himanshujain112/lootbot.git
cd lootbot
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure environment variables

Create a `.env` file in the project root:

```env
DISCORD_TOKEN=your_discord_bot_token_here
RAPIDAPI_KEY=your_rapidapi_key_here
```

### 4️⃣ Run the bot

```bash
node index.js
```

---

## 📖 Usage

Invite the bot to your Discord server and use:

| Command | Description                                        |
| ------- | -------------------------------------------------- |
| `!loot` | Fetches current free games from Epic Games & Steam |

---

## 🧠 How It Works

LootBot avoids scraping entirely by consuming the **Game Deals & Freebies API**, which returns a clean JSON payload of active free games.

```js
// The magic line that makes this bot fast
const response = await axios.get(
	"https://game-deals-freebies-api.p.rapidapi.com/epic",
	{
		headers: {
			"X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
			"X-RapidAPI-Host": "game-deals-freebies-api.p.rapidapi.com",
		},
	},
);
```

This approach ensures:

- Stability
- Speed
- No rate-limit bans

📚 Check the **full API documentation** on RapidAPI for more details.

---

## 🤝 Contributing

Contributions are welcome! Ideas you could work on:

- Slash command support (`/loot`)
- Scheduled auto-posting via cron jobs
- Expanded Steam deal tracking

### Contribution flow

1. Fork the project
2. Create a feature branch

    ```bash
    git checkout -b feature/AmazingFeature
    ```

3. Commit your changes

    ```bash
    git commit -m "Add AmazingFeature"
    ```

4. Push to your branch

    ```bash
    git push origin feature/AmazingFeature
    ```

5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**.

---

Built with 💜 by **CodeMeoww**
