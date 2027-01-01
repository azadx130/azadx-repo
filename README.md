# AZADX Motion · 2.1 beta 1

A rootless jailbreak tweak by Azad. Snake moves icons along alternating rows. Drag back to reverse the motion. [Try the interactive preview](https://azadx130.github.io/azadx-repo/) or install the beta with Sileo or Zebra.

## Install

Open the [AZADX source](https://azadx130.github.io/azadx-repo/) on your iPhone and tap **Add to Sileo** or **Add to Zebra**. Confirm the source, refresh, find **AZADX Motion**, install and respring. You can also add the Pages URL in Sources or download the [rootless package](./AZADX-Motion-2.1-beta1-rootless.deb) directly.

If you already added the source, refresh it and upgrade AZADX Motion. This is the same build as the 2.1 beta 1 test package. Existing swipe preferences are preserved.

A respring issue has been reported. Check the installation result and confirm your jailbreak is active. Look for **Loaded in SpringBoard** in AZADX Motion settings. The preview can run independently of the system effect.

The package targets Dopamine with ElleKit and PreferenceLoader. It declares iOS 15 or later and the iphoneos-arm64 package architecture. Physical device compatibility is unverified. Test one effect at a time.

## Animation settings

Open **Settings → AZADX Motion → Preview Snake** to try a sample grid. For Home Screen swipes, enable **Effects** and **Home Screen**. Under **Swipe style**, choose **Snake**, Cube, Inside Cube, Carousel, Cover Flow, Fan, Barrel Roll, Wave, Helix, Tunnel or Flip. **Cycle on swipe** rotates through all eleven effects. Try two pages of regular icons first. The tweak uses normal scrolling if it cannot recognize the grid.

You can independently enable the unlock ripple, app spring zoom, notification bounce and Control Center cascade. Adjust speed, bounce and intensity. Page movement follows your swipe. Reduce Motion pauses the animation effects.

## Optional window launcher

Install [Zetsu](https://chariz.com/get/zetsu) 1.6.6 or newer separately and use Window mode. Turn on **Settings → AZADX Motion → Window group → Home Screen launcher**. Choose up to four different installed apps from the list, then tap the four squares above the dock. Zetsu and iOS decide how many windows stay visible. The launcher has its own switch.

Turn off both **Effects** and **Home Screen launcher** to disable the tweak. Remove the package and respring to uninstall.

## Package integrity

- Identifier `com.azadx.motion`
- Version `2.1.0~beta1`
- Size 101,308 bytes
- SHA-256 `7152e8cbc10d6e4f9f55cf37fe5d02d4cec1c5177ff59a574c3988d659298c54`

The flat APT repository has checksums for the package and its indexes. The repository metadata has no OpenPGP signature. The web demo is an illustration of the swipe styles. It does not install or modify anything on your device.
