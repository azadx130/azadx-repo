# AZADX Motion · 2.2 beta 2

A rootless jailbreak tweak by Azad. Umbrella spins icons around a glass canopy. Raindrops move in perspective and form ripples when they hit the glass. [Try the interactive preview](https://azadx130.github.io/azadx-repo/) or install the beta with Sileo or Zebra.

## Install

Open the [AZADX source](https://azadx130.github.io/azadx-repo/) on your iPhone and tap **Add to Sileo** or **Add to Zebra**. Confirm the source, refresh, find **AZADX Motion**, install and respring. You can also add the Pages URL in Sources or download the [rootless package](./AZADX-Motion-2.2-beta2-rootless.deb) directly.

If you already added the source, refresh it and upgrade AZADX Motion. This version upgrades the 2.1 beta and 2.2 beta 1. Existing swipe preferences are preserved.

A respring issue has been reported. Check the installation result and confirm your jailbreak is active. Look for **Loaded in SpringBoard • 2.2 beta 2** in AZADX Motion settings. The preview can run independently of the system effect.

The package targets Dopamine with ElleKit and PreferenceLoader. It declares iOS 15 or later and the iphoneos-arm64 package architecture. Physical device compatibility is unverified. Test one effect at a time.

## Animation settings

Open **Settings → AZADX Motion → Preview Umbrella** to try the moon gesture with sample messages. For the live Lock Screen, enable **Effects** and **Lock Screen umbrella**. The latter starts off. Tap or drag up on the moon in portrait, then drag a symbol sideways to spin the ring. Live symbols only show their names. The scene closes after ten seconds of inactivity. If the tweak cannot recognize your Lock Screen, it leaves it alone.

For Home Screen swipes, enable **Effects** and **Home Screen**. Under **Swipe style**, choose **Umbrella**, Snake, Cube, Inside Cube, Carousel, Cover Flow, Fan, Barrel Roll, Wave, Helix, Tunnel or Flip. **Cycle on swipe** rotates through all twelve effects. Try two pages of regular icons first. The tweak uses normal scrolling if it cannot recognize the grid.

You can independently enable the unlock ripple, app spring zoom, notification bounce and Control Center cascade. Adjust speed, bounce and intensity. Page movement follows your swipe. Reduce Motion pauses the animation effects.

## Optional window launcher

Install [Zetsu](https://chariz.com/get/zetsu) 1.6.6 or newer separately and use Window mode. Turn on **Settings → AZADX Motion → Window group → Home Screen launcher**. Choose up to four different installed apps from the list, then tap the four squares above the dock. Zetsu and iOS decide how many windows stay visible. The launcher has its own switch.

Turn off both **Effects** and **Home Screen launcher** to disable the tweak. Remove the package and respring to uninstall.

## Package integrity

- Identifier `com.azadx.motion`
- Version `2.2.0~beta2`
- Size 1,451,384 bytes
- SHA-256 `f0ab27f6d046fb8239bb101b92c667819b3511ad72ec0aec23797b47d51d5565`

The flat APT repository has checksums for the package and its indexes. The repository metadata has no OpenPGP signature. The interactive demo uses the same rain and icon geometry as the tweak. The device layouts are illustrative. It does not install or modify anything on your device.
