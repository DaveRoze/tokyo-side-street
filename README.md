# Tokyo side street

A theme for the Claude desktop app. Your chat sits in the middle of a quiet Tokyo alley, with a noodle shop on one side, a bar on the other, and a black cat keeping watch. The scene and the app's colors follow your computer's clock.

| Time | Look | Shops | Colors |
| --- | --- | --- | --- |
| Morning, 6 to 10 am | Pink and gold sunrise | Shutters down | Light |
| Day, 10 am to 5 pm | Blue sky and big white clouds | Open | Light |
| Evening, 5 to 8 pm | Sunset at the end of the alley | Open | Dark |
| Night, 8 pm to 6 am | Violet neon and light rain | Shutters down | Dark |

## Install

In the Claude desktop app: click + next to the prompt box, then Plugins, Add marketplace with `DaveRoze/tokyo-side-street`, then Add plugin.

At the prompt of a Claude Code terminal session:

```
/plugin install tokyo-side-street --marketplace DaveRoze/tokyo-side-street
```

Answer `y` to add the marketplace, then choose a scope. The user scope applies the theme to all your sessions.

From a shell:

```
claude plugin install tokyo-side-street --marketplace DaveRoze/tokyo-side-street
```

## Choosing a time of day

- `/alley morning`, `/alley day`, `/alley evening` or `/alley night` stays on that look.
- `/alley auto` follows the clock again.
