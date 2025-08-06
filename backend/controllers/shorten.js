import { UrlModel } from "../models/urlmodel.js";
import { nanoid } from "nanoid";

export const shorten = async (req, res) => {
  const { orgUrl } = req.body;

  if (!orgUrl) {
    return res.status(400).json({ success: false, error: "URL is required" });
  }

  if (!orgUrl.startsWith("https://")) {
    return res.status(403).json({ success: false, error: "URL is invalid" });
  }

  
  const baseUrl = "http://localhost:3000";
  if (orgUrl.startsWith(baseUrl)) {
    return res
      .status(400)
      .json({ success: false, error: "The URL is already shortened" });
  }

  try {
    const existing = await UrlModel.findOne({ orgUrl: orgUrl });

    if (existing) {
      return res.status(200).json({
        success: true,
        message: "The shorten url already present",
        shortCode: `${existing.shortUrl.shortCode}`,
      });
    }

    let shortCode;
    let codePresent = true; 

    while (codePresent) {
      shortCode = nanoid(5);
      const alreadypresent = await UrlModel.findOne({
        "shortUrl.shortCode": shortCode,
      });
      if (!alreadypresent) {
        codePresent = false;
      }
    }

    await UrlModel.create({
      orgUrl,
      shortUrl: {
        shortCode,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Short URL created",
      shortCode: `${shortCode}`,
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};
