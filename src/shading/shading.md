# Shading

Shading is an important part of the process of making pixel art. Coincidentally, it's incredibly deep, complicated, and offers many opportunities for personal choice. It adds depth and has the opportunity to add lots of detail and polish to the artwork.

![shading](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSYsJzCllksf_cyreQSKlrAhDkXmJIs0uDfYzv-tUMyW6essmt8iybSjM1&s=10)

## Dimensions of Shading

Shading can be classified along several independent dimensions. These dimensions describe different aspects of how light, shadow, and tonal variation are represented. A single shading technique can combine characteristics from multiple dimensions.

### 1. Illumination Model

Describes how light is distributed across a surface and how its interaction with the object is represented.

- **Directional illumination:** Light originates from a particular direction, producing highlights and shadows according to the orientation of surfaces.
- **Radial illumination:** Brightness is distributed around a central point, often producing center-to-edge tonal variation.
- **Ambient illumination:** Light is distributed broadly, illuminating surfaces without a single dominant direction.
- **Occlusion-based illumination:** Light is reduced in areas obstructed by surrounding geometry or other objects.
- **Backlighting:** Light originates behind the subject, potentially illuminating its silhouette.

### 2. Tonal Representation

Describes how different brightness levels and colors transition into one another.

- **Flat:** Uses uniform color regions without tonal transitions.
- **Hard-edged:** Uses abrupt transitions between distinct tonal regions.
- **Gradient:** Uses gradual transitions between tonal regions.
- **Dithered:** Uses patterns of alternating pixels to simulate intermediate tones.
- **Banded:** Represents tonal transitions through distinct, discrete bands.

### 3. Pixel Distribution Technique

Describes how individual pixels and pixel clusters are arranged to produce tonal variation.

- **Cluster-based:** Uses contiguous groups of pixels to form coherent tonal regions.
- **Stippled:** Uses scattered individual pixels or small clusters to produce tonal variation.
- **Dithered:** Uses alternating pixel patterns to simulate intermediate colors.
- **Contour-based:** Arranges pixels to follow the shape and curvature of a surface.
- **Outline-based:** Uses outline color, thickness, or variation to contribute to the perception of shading.

### 4. Geometric Distribution

Describes where shading is positioned relative to an object's geometry.

- **Edge-based:** Concentrates shading near the boundaries of an object or surface.
- **Center-based:** Concentrates brightness or darkness around the center of a surface.
- **Face-based:** Assigns different tonal values to distinct geometric faces.
- **Contact-based:** Concentrates shadows around points where surfaces or objects meet.
- **Curvature-based:** Distributes shading according to changes in surface curvature.
- **Silhouette-based:** Emphasizes the outer contour of an object through tonal variation.

### 5. Surface Texture

Describes local variations in surface appearance, including patterns, irregularities, and material-specific details.

- **Uniform:** Maintains a consistent appearance without noticeable local variations.
- **Grainy:** Contains numerous small-scale irregularities distributed across the surface.
- **Speckled:** Contains isolated spots or small contrasting regions.
- **Noisy:** Contains irregular, seemingly random variations in color or brightness.
- **Patterned:** Contains recognizable repeating structures or motifs.
- **Striated:** Contains elongated marks or variations following a particular direction.
- **Rough:** Uses irregular surface details and tonal variations to suggest physical unevenness.
- **Smooth:** Minimizes local variations to suggest an even, polished surface.

### Combining Dimensions

These dimensions are independent rather than mutually exclusive. A shading style can be described by combining characteristics from several dimensions.

For example, a sprite might use:

- Directional illumination.
- Hard-edged tonal representation.
- Cluster-based pixel distribution.
- Curvature-based geometric distribution.
- Contact-based ambient occlusion.

This multidimensional classification makes it possible to describe shading techniques precisely without forcing them into a single category.

**TODO: define the shading rules across the dimensions**
