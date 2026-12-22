# Pixel Clusters

> Pixel clusters are groups of pixels that are visually acting as one whole.

Pixel clusters can be divided into two categories based on the colors of the constituent pixels:

* Same-color pixel clusters
* Similar-color pixel clusters

One of the most important roles of pixel clusters is defining shapes.

## Orphan pixels

There's one kind of pixel clusters that is notoriously bad at defining the shape: *orphan pixels*.

They're not inherently bad but their misuse can easily make the pixel art noisy and cluttered.

> As a rule of thumb, avoid the orphan pixels.

### Eliminating orphan pixels

Some common techniques for eliminating orphan pixels are:

* Just removing them (duh)
* Replacing orphan pixels with bigger 3+ pixel clusters
* Spacing them out

### Using orphan pixels responsibly

#### Individual small details on small canvas

When the canvas size is small, orphan pixels can be necessary in order to display small details. However, then you have to make sure that larger pixel clusters wouldn't work.

#### Scattered details

Scattered details like stars or sand require deliberate placement/distribution of individual pixels so as to avoid incidental clusters with distinct density.

#### Roughness of surface

This will be covered in the section about the shadowing and tinting.

## Dithering

Dithering is a technique where the arrangement of typically two colors creates an illusion of creating in-between colors.

![dithering](https://resprite.fengeon.com/res/doc-imgs/dither-patterns.png)

Given the low canvas sizes, it's recommended to avoid the dithering.
