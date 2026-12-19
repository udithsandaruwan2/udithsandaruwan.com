# Portrait prompts

Six images, one continuous scene: the same room, chair, suit and light. Save each result in `src/portraits/` with the file name shown. The site picks it up by name (`.jpg`, `.png`, `.webp` or `.avif`), with no code change.

| File name | Where it shows | Ratio | Size | Priority |
|---|---|---|---|---|
| `hero` | Home, full screen | 16:10 | 2560 x 1600 | 1 |
| `hero-mobile` | Home, on phones | 9:16 | 1080 x 1920 | 2 |
| `about` | About, beside the headline | 4:5 | 1600 x 2000 | 3 |
| `contact` | Behind the contact form, every page | 16:9 | 2560 x 1440 | 4 |
| `desk` | Home, "How I can help" | 16:9 | 1920 x 1080 | 5 |
| `teaching` | About, after Experience | 16:9 | 1920 x 1080 | 6 |

## Before you start

1. Use a tool that accepts photos of you as references.
2. Upload 3 or 4 sharp photos: front, three-quarter left, three-quarter right, and one smiling. Use daylight, no sunglasses and no filters. The photo on your current site is too small to use alone.
3. Make `hero` first. Once you like it, attach it as a reference for the other five so the room, suit and light stay the same.

## 1. `hero` (16:10)

> Use the attached photos as the exact reference for this man's face, hairstyle, beard, skin tone and build. Do not beautify, slim or lighten him.
>
> Cinematic editorial portrait, wide 16:10 frame. He sits back in a large deep-teal velvet wingback armchair, relaxed and confident, one ankle resting on the other knee, looking straight into the camera with a calm, serious expression. He wears a tailored charcoal suit, a crisp white shirt and a slim black tie. His right hand rests on the arm of the chair holding a clear glass of amber Ceylon tea. His left hand rests on his leg.
>
> Background: a dark wall of tall black timber panels with thin vertical seams, and a dark wooden floor.
>
> Lighting: low-key studio light. A soft neutral key light from the front left shapes his face. A strong saturated red light from the right paints the right edge of his hair, cheek, shoulder and the right side of the armchair. A faint red haze falls diagonally through the top right corner. Deep shadows, with detail still visible in the suit.
>
> Composition: camera at chest height, 50mm lens. His head is slightly right of centre, with the top of his hair about 12% below the top edge and his chin no lower than 38% down the frame. The right 30% of the frame is empty dark wall. The lower half is dark and uncluttered, because large text will sit on top of it.
>
> Photorealistic, natural skin texture, fine film grain, sharp focus on the eyes. No text, no logos, no watermark, no ID card or lanyard.

**Reject it if:** his face falls below the middle of the frame, the right side is busy, or the hands look wrong.

## 2. `hero-mobile` (9:16)

Attach your finished `hero` image.

> Same man, same suit, same armchair, same room and same lighting as the attached image. Vertical 9:16 frame.
>
> He sits in the teal wingback armchair facing the camera, with the same calm expression and the same glass of tea. His face is centred horizontally, between 15% and 38% down the frame. The armchair and his legs fill the lower half and fall into deep shadow, because large text will sit there. Red light from the right, dark timber panels behind.
>
> Photorealistic, natural skin texture, fine film grain. No text, no logos, no watermark.

## 3. `about` (4:5)

> Same man, same suit and same lighting as the attached image. Vertical 4:5 close portrait, head and shoulders, 85mm lens, shallow depth of field.
>
> He has loosened his tie slightly and turned his shoulders to the left, with his face towards the camera and the beginning of a warm, genuine smile. Soft neutral light on the left side of his face, saturated red rim light along the right side of his hair, ear and shoulder. Plain black timber panels behind, out of focus.
>
> Photorealistic, visible skin texture, sharp eyes, fine film grain. No text, no logos, no watermark, no ID card or lanyard.

## 4. `contact` (16:9)

You are not in this one. The empty chair is the invitation: the headline over it says "Take a seat".

> Same room, same armchair and same lighting as the attached image, with nobody in it. Wide 16:9 frame.
>
> The deep-teal velvet wingback armchair stands empty just left of the centre of the frame, angled slightly towards the camera, as if waiting for a guest. The left quarter of the frame is empty, dark wall. A small round dark wood table beside it holds a full glass of amber tea with a little steam. Tall black timber panels with thin vertical seams behind, dark wooden floor. Strong saturated red light from the right catches the right edge of the chair. The right 40% of the frame is empty, very dark wall.
>
> Photorealistic, fine film grain. No people, no text, no logos, no watermark.

## 5. `desk` (16:9)

> Same man as the attached photos, in the same white shirt with the sleeves rolled up and no jacket or tie. Wide 16:9 frame, seen from the side at desk height, 35mm lens.
>
> He works at a heavy dark wood desk at night, leaning in towards a large monitor, one hand on the keyboard, focused. The screen faces away from the camera and throws a soft cool teal light on his face. Saturated red light comes from behind him on the right and outlines his hair and shoulders. On the desk: a notebook with hand-drawn system diagrams, a pen and a clear glass of tea. Tall black timber panels behind.
>
> Photorealistic, natural skin texture, fine film grain. No readable text, no logos, no watermark.

## 6. `teaching` (16:9)

> Same man as the attached photos, in the same charcoal suit jacket and white shirt, no tie. Wide 16:9 frame, 35mm lens, taken from the back of a small dark classroom.
>
> He stands at a large blackboard covered in simple chalk boxes and arrows, mid-explanation, turned towards the room with one hand pointing at the board and a warm, engaged expression. Three or four students sit in the foreground as dark, out-of-focus silhouettes seen from behind. A soft neutral light falls on him, and saturated red light from the right catches the edge of the board and his shoulder.
>
> Photorealistic, natural skin texture, fine film grain. No readable text, no school logos, no watermark.

## Quick fixes

| Problem | Add to the prompt |
|---|---|
| It doesn't look like you | "Match the face in reference photo 1 exactly. Keep the same nose, jaw, hairline and skin tone." |
| Skin looks plastic | "Unretouched skin with pores and small imperfections." |
| Too red | "Red light only on the right edge. The left side of the face stays neutral." |
| Too dark behind the text | Nothing to fix. The site needs that area dark. |
| Face too low in `hero` | "Pull the camera back and tilt it down slightly, so his head sits in the upper third." |
