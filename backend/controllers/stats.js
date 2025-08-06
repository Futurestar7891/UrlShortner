import { UrlModel } from "../models/urlmodel.js";
export const stats=async(req,res)=>{
    const { code } = req.params;
    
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
     const clickCount=urlCodeExist.shortUrl.clickCount;
     const createdAt=urlCodeExist.shortUrl.createdAt.toDateString();
      return res.status(200).json({
        success:true,
        clickCount:clickCount,
        createdAt:createdAt,
      })
      } catch (err) {
        console.log(err.message);
        return res.status(500).json({ success: false, error: err.message });
      }
}