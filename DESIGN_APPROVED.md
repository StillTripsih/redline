# Approved RedLine design

Reference: https://claude.ai/artifact/GptGDgKZbdRscAXzJTj9m7

Implementation target: supplied text handoff, 390 x 844. Vertical 16px day line, 24px page insets, 80px/200 main digits, 48px/200 secondary digits, 22px/600 current time. Primary action 80px high with 28px radius; icon targets at least 44px. Tokens: background #0A0A0B, accent #FF453A, ink #F5F5F7, muted #9A9AA0, control #141416, passive #2A2A2E, divider #232326. Preserve custom palettes and data.

Artifact could not be opened (HTTP403), so visual matching has not been verified. DOM integration is not browser rendering or an iPhone test.

## Latest override, 6.7
The user now requests bottom-up time (00 below, 24 above), more time labels, both countdowns in one row, a subdued start action and roomier secondary screens. These replace the earlier top-down/large-CTA specifications. Unknown time must not be labelled inactivity.
