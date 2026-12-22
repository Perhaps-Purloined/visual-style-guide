# Canvas size

Before any pixel art images are created, it is important to define the **canvas size**.

The canvas size determines the 

* **resolution** (how much *space* you have for pixels) and
* **aspect ratio** of the game's visuals ("width to height ratio),

which in turn affect the overall visual style and clarity of the pixel art.

When displaying "Perhaps Purloined", there are two important resolutions to consider: the **native resolution** of the game's canvas and the resolution at which it is displayed on the player's screen, **"game world resolution"**.

## Game World Resolution

The "game world resolution" in Perhaps Purloined is **1280x720** pixels (16:9 aspect ratio).

<center>
<img src="https://www.bluecinetech.co.uk/wp-content/uploads/2023/08/1280x720.jpg" alt="1280x720 resolution">
</center>

## Character Sprite Canvas Size

Currently, the canvas size for character sprites is set to **48x48** pixels. However, this is likely too small for the desired level of details.

**Will you help determine the appropriate canvas size for character sprites?**

## Inventory grid and Item Canvas Size

### Inventory Grid Sizes

The game uses an inventory grid to display items, and each item has its own *shape* and *size* within the inventory grid.

In order to keep the level of detail consistent and visually appealing, each cell in the inventory grid gets **32x32** pixels.

When choosing the canvas size for individual items, it is first important to consider the size of the item within the inventory grid.

Here are some examples of *inventory grid sizes* for different types of items:

- Small items (1x1 cell): strawberry, redcurrant, blackcurrant, whitecurrant, cherry, cherry tomato.
- Medium items (2x2 cells): potato, apple.
- Larger items (3x3 cells): cabbage.

### Inventory Grid Sizes to Canvas Size Mapping

To determine the appropriate canvas size for individual items, we map the inventory grid size to the canvas size:

- Small items (1x1 cell): 32x32 pixels <img src="https://raw.githubusercontent.com/Perhaps-Purloined/pp_core_addon/refs/heads/main/items/cherry/cherry.png" alt="Cherry" width="32" height="32">
- Medium items (2x2 cells): 64x64 pixels <img src="https://raw.githubusercontent.com/Perhaps-Purloined/pp_core_addon/refs/heads/main/items/potato/potato.png" alt="Potato" width="64" height="64">
- Larger items (3x3 cells): 96x96 pixels <img src="https://raw.githubusercontent.com/Perhaps-Purloined/pp_core_addon/refs/heads/main/items/cabbage/cabbage.png" alt="Cabbage" width="96" height="96">

Less-common shapes:

Corn has a 3x2 cell size in the inventory grid. Therefore, its canvas size should be 96x64 pixels (3\*32 by 2\*32). <img src="https://raw.githubusercontent.com/Perhaps-Purloined/pp_core_addon/refs/heads/main/items/corn/corn.png" alt="Corn" width="96" height="64">
