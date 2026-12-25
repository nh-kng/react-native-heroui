# link-button

Package-authored composition of the owned Button styles and the shared [Link](../link/UPSTREAM.md) navigation. It follows the HeroUI React handbook, which styles anchors with `buttonVariants`, and is not the HeroUI Native component of the same name: that one is a borderless ghost button for inline text, which this package exposes as `Link`.

Web renders a React Aria anchor with the Button classes. Native renders the pinned Button with link accessibility semantics. Rendering, focus, screen-reader output, and native URL opening remain unverified.
