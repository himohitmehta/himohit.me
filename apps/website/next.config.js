/** @type {import('next').NextConfig} */
const nextConfig = {
	async redirects() {
		return [{ source: "/projects", destination: "/work", permanent: true }];
	},
};

module.exports = nextConfig;
