require("dotenv").config();
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const axios = require("axios");

const client = new Client({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
	],
});

async function getFreeGames() {
	const options = {
		method: "GET",
		url: "https://game-deals-freebies-api.p.rapidapi.com/epic",
		headers: {
			"X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
			"X-RapidAPI-Host": "game-deals-freebies-api.p.rapidapi.com",
		},
	};

	try {
		const response = await axios.request(options);
		return response.data.active;
	} catch (error) {
		console.error("API Error:", error);
		return [];
	}
}

client.on("messageCreate", async (message) => {
	if (message.author.bot) return;

	if (message.content === "!loot") {
		message.channel.send("🔍 *Scanning for freebies...*");

		const games = await getFreeGames();

		if (games.length === 0) {
			return message.reply(
				"No free games found right now. Check back later!",
			);
		}

		games.forEach((game) => {
			const embed = new EmbedBuilder()
				.setColor(0x0099ff)
				.setTitle(game.title)
				.setDescription(game.description)
				.setImage(game.image)
				.addFields(
					{
						name: "Original Price",
						value: game.originalPrice || "Free",
						inline: true,
					},
					{ name: "Status", value: "🔥 Active Now", inline: true },
				)
				.setURL(game.storeUrl)
				.setFooter({ text: "Powered by Game Deals & Freebies API" });

			message.channel.send({ embeds: [embed] });
		});
	}
});

client.on("ready", () => {
	console.log(`😺 LootBot is online as ${client.user.tag}!`);
});

client.login(process.env.DISCORD_TOKEN);
