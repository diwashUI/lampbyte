# LampByte Shop model quality, straight notes (Dec 27, 2026)

## Tested free spaces
- IDM-VTON (nymbo/yisol), steps 30, new ad presets, detailed prompt: ran in 20s.
  Kurti result: attractive model and studio, embroidery kept, BUT long kurti
  cropped to a top, white preset pants stayed. IDM is upper-body only.
  Not ad quality for dress/saree/kurti. Shirt test blocked by quota after.
- Kolors Virtual Try-On: "Too many users, please try again later".
- Leffa dress mode: ZeroGPU quota exceeded from this IP
  (90s requested vs 26s left on IDM retry, try again in about 20 hours).
  Anonymous quota is per visitor IP, so site visitors get fresh quota.
- CatVTON official space is in error.

## Current routing in shop.html
- Dress/Saree/Kurti/Skirt: Leffa dress_code dresses, then IDM, then Kolors.
- Pants: Leffa lower_body, then Kolors.
- Shirt/T-shirt/Hoodie/Jacket: IDM steps 30 detailed ad prompt, yisol, Kolors, Leffa upper.
- Ad presets are M defaults, S/L kept. All presets 768x1024.

## Quality verdict
Free try-on spaces do not reliably reach proper ad quality: plasticky fabric,
cropped long garments, busy/quota failures. Do not promise ad quality from
free generation. Human-checked DM version stays the real offer.

## Best upgrade: Gemini image editing (paid, cheap, no free API tier)
- Model gemini-2.5-flash-image: image output has NO free API tier.
  Standard price about $0.039 per 1024px image. 100 designs about $3.90.
- That fits Shop+Photos $19 for 10 designs with large margin.
- Design: Cloudflare Pages Function POST /api/model
  1. Browser sends garment photo + type/size/shop details to function.
  2. Function holds GEMINI_API_KEY as Cloudflare secret, never in browser.
  3. Function calls Gemini generateContent with garment image + ad preset
     image + prompt: same garment exactly, attractive model, proper fit,
     realistic fabric folds/shadows, premium studio ad photo, 4:5.
  4. Function returns image, page builds ad/catalog/reel pack as now.
  5. Rate limit per IP in function, fallback to free spaces, then DM.
- Needs diwash: Google AI Studio API key with billing enabled, budget cap,
  key added as Cloudflare secret by him. No key in code or chat.
- Alternative free boost: Hugging Face token raises ZeroGPU quota, but same
  model quality, and token must also sit in a Pages Function proxy.
