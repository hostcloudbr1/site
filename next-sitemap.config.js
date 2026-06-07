/** @type {import('next-sitemap').IConfig} */

module.exports = {
	siteUrl: "https://hostcloudbr.com/",
	generateRobotsTxt: true,
	robotsTxtOptions: {
		policies: [
			{
				userAgent: "*",
				allow: "/",
			},
		],
	},
	additionalPaths: async (config) => [
		await config.transform(config, "/infraestrutura"),
	],
};
