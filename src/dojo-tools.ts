export const repository =
	"https://github.com/Dojo-Open-Source-Project/dojo-tools";

export const libraries = [
	{
		name: "rust-bitcoin-wasm",
		summary: "Use rust-bitcoin from JavaScript.",
		description:
			"Decode transactions, inspect blocks, and derive addresses in Node.js. WebAssembly bindings let you use rust-bitcoin without installing a Rust toolchain.",
	},
	{
		name: "bip47",
		summary: "Receive payments without reusing addresses.",
		description:
			"Give wallet users a reusable payment code they can share publicly. Each sender can derive a fresh Bitcoin address for every payment.",
	},
	{
		name: "auth47",
		summary: "Sign in with a BIP47 identity.",
		description:
			"Let people sign in to your service with their wallet. Generate an Auth47 challenge and verify the signed response against their BIP47 payment code.",
	},
	{
		name: "boltzmann",
		summary: "Measure transaction privacy.",
		description:
			"Analyze how a transaction’s inputs could map to its outputs. Calculate transaction entropy and identify links that appear in every possible mapping.",
	},
	{
		name: "next-block-estimator",
		summary: "Estimate fees for the next block.",
		description:
			"Use your Bitcoin Core node’s mempool to estimate fee rates for different chances of confirmation in the next block. Based on Samourai’s $1 Fee Estimator.",
	},
];
