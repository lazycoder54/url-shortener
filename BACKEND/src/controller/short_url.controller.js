
import { getShortUrl } from "../dao/short_url.js";
import {
  createShortUrlWithoutUser,
  createShortUrlWithUser
} from "../services/short_url.service.js";
import wrapAsync from "../utils/tryCatchWrapper.js";

export const createShortUrl = wrapAsync(async (req, res) => {
  const { url, slug } = req.body;

  let shortUrl;

  if (req.user) {
    shortUrl = await createShortUrlWithUser(
      url,
      req.user._id,
      slug
    );
  } else {
    shortUrl = await createShortUrlWithoutUser(url);
  }

  const baseUrl = process.env.SHORT_URL_BASE.replace(/\/+$/, "");

  res.status(200).json({
    shortUrl: `${baseUrl}/${shortUrl.replace(/^\/+/, "")}`
  });
});

export const redirectFromShortUrl = wrapAsync(async (req, res) => {
  const { id } = req.params;

  const url = await getShortUrl(id);

  if (!url) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(url.full_url);
});
