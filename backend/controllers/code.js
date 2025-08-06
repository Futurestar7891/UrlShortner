import { UrlModel } from "../models/urlmodel.js";

export const code = async (req, res) => {
  const { code } = req.params;
  console.log(code);
  if (!code) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide url" });
  }

  try {
    const urlCodeExist = await UrlModel.findOne({ "shortUrl.shortCode": code });

    if (!urlCodeExist) {
      return res
        .status(404)
        .json({ success: false, message: "Short URL not found" });
    }

    urlCodeExist.clickCount++;
    await urlCodeExist.save();
    console.log(urlCodeExist.orgUrl)
    return res.redirect(urlCodeExist.orgUrl);
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};
