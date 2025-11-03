import config from "config";
import mongoose from "mongoose";
import logger from "./logger";

const initDb = async () => {
    try {
        logger.info("Database : " + String(config.get("database.url")));
        await mongoose.connect(config.get("database.url"));
    } catch (err) {
        logger.error(err);
        process.exit(1);
    }
};

export default initDb;
