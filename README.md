# Momentum Labs

A 2D portal-style puzzle game for iPhone and iPad, in one self-contained HTML file (`index.html`). There are 25 test rooms in three arcs. MERIT, the lab's onboarding AI, has been pushed aside by MARGIN, a rogue AI CFO, and your job is to carry MERIT back to the mainframe.

Current version: 0.14.0 (shown in the bottom-right corner of the title screen).

## Play

Once GitHub Pages is on, the game is at **https://bbarcio.github.io/bportal/**.

Best played in landscape. On iPhone or iPad, open it in Safari and use **Share → Add to Home Screen**. It then opens like an app: its own icon, full screen, no Safari bars, and it still opens with no internet after the first visit. Progress and voice picks are saved on the device.

### Updates

The home screen app always runs the newest version whenever it's online. `sw.js` asks the site first for every file and only uses its saved copy when there's no connection. When the app comes back to the front, it also checks for a newer version and reloads into it on the title screen (or the next time the player returns there, so no room in progress is lost). To release: push to `main` and bump `GAME_VERSION` in `index.html`.

## Publishing with GitHub Pages

The site is served straight from the `main` branch, with no build step:

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick branch **main** and folder **/ (root)**, then **Save**.

The page goes live a minute or two later. Every push to `main` updates it. The empty `.nojekyll` file tells Pages to serve the files as they are.

## Versions

- **0.14.0:** New closing text: MERIT and MARGIN on learning from each other and working together, a team photo, and one (1) cake. Each ending line now stays up long enough to read and hear, and the cake line gets an extra beat before the credits. Two lines in the final room changed to match.
- **0.13.9:** Reboot (room 20): MERIT's wake line now says "Please don't leave me here", since she's on the ground.
- **0.13.8:** Board Room (room 24): the mirror cube now starts on your side next to MERIT, and a stand under the laser catches it. Set it down near the stand and it clicks in facing the right way; the stand's frame also stops you walking into the beam. Angled portals now show a visible sputter where they swallow a laser or a light bridge (every room with angled panels; nothing plays differently).
- **0.13.7:** Reboot (room 20) redone: MERIT sits in one curve, and a laser receiver in the floor beside her takes the beam. She wakes when she's seated and the receiver is lit, since she blocks lasers. The upper left panel is now one portal spot, so any tap there sends the beam beside her. Par is still 5.
- **0.13.6:** Reboot (room 20): the power socket now shows one cradle for MERIT with a laser receiver set in the floor under it, dark until the laser powers her and lit after. The room plays the same.
- **0.13.5:** A two-tile exit now draws one door instead of two overlapping doors (Board Room and the final room). How you reach each exit is unchanged.
- **0.13.4:** The final room, Room for All of Us, rebuilt, par 6. MERIT now has one dock on top of the mainframe: set her in and the clamps lock her there for good. A separate POWER receiver takes the laser, and a line carries the power to her. Once she wakes she stays awake, frees the caged associate, and switches on her light bridge, which you send through your portals to reach the exit. Her eye now opens on the tower itself.
- **0.13.3:** Board Room (room 24) rebuilt as a board vote, par 4. MERIT's door needs two votes. Throw the associate off the angled panel into the empty board seat, then send the light rail through the same two portals to bridge the acid, fetch the mirror cube from the seat wall and set it under the board's laser to burn the drone and light the receiver. Do it in the wrong order and the laser burns the associate on its ledge.
- **0.13.2:** Hostile Takeover (room 23) rebuilt, par 6. A sentry guards MERIT: loop it in an endless fall and fling it off the high wall into a pit of violet pads, where its weight switches off the field at her door. Then loop yourself with MERIT and fling off the angled panel up to her door.
- **0.13.1:** In-room lines (MARGIN, MERIT and the others) now show in the strip above the room, over the room name, so they no longer cover the top of the room. Short messages like "Bring MERIT with you" moved to the strip below the room.
- **0.13.0:** Arc 3 rebuilt for variety. Records: a light bridge carries you over a flooded archive and the laser, then you drop it to light the receiver. Shadow: catch the associate's fall in a floor portal and throw it off an angled panel into the cubicle. Hostile Takeover: fall through an endless loop carrying MERIT and shoot the high wall mid-fall to fly over. Board Room: set a mirror cube under the board's laser so it burns the drone through the glass, then cross with MERIT. Aim help now also covers angled panels.
- **0.12.5:** Second Pass now comes before Beam (rooms 6 and 7), so lasers through portals are introduced before crates as shields. New intro lines for both rooms; saved scores move with their rooms.
- **0.12.4:** room numbers and names no longer overlap on small screens; installable home screen app (icon, full screen, offline play, automatic updates) with an Add to Home Screen tip for iPhone and iPad visitors.
- **0.12.3:** spoken voices use natural pitch, and a VOICE panel (title screen or pause menu) lets you pick a device voice for MERIT and one for MARGIN, with a HEAR button to try each. Picks are saved on the device. Blips stay the default.
- **0.12.2:** the spoken voice (VOICE: SPEAK) now starts on iPhone and iPad. Speech is switched on from inside a tap, the way Safari requires, and lines no longer get lost when one cuts off another.
- **0.12.1:** version number shown on the title screen. No gameplay changes.
- **0.12.0:** MERIT's final room restyled as her mainframe home.
