const cloudinary = require("cloudinary").v2;
const dotenv = require("dotenv");
dotenv.config();

exports.cloudinaryConnect = async () => {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME ||"dgdyrvaqz",
      api_key: process.env.CLOUD_API_KEY ||"736125658266478",
      api_secret: process.env.CLOUD_API_SECRET ||"mP2AZTjaHbeeG7uySwgP87ncemY",
    });
  } catch (error) {
    console.log(error.message);
  }
};
