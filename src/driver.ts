import { defineDatabaseDriver } from "@osmoramails/plugin-sdk";

export default defineDatabaseDriver({
	driver: "postgres-js",
	load: () => import("postgres"),
});
