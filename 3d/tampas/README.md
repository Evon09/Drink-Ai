**English** · [Português](README.pt.md)

# Lids for the stacked garden

Nine lids that go in place of the pond with stones, on the same seat. **Every part is a single color**: whatever has more than one color is made of separate parts, so none of them needs a multicolor printer or a filament change halfway. The last one lights up: a light shows which pump is pouring.

> [!WARNING]
> None has been printed yet. Before a lid with ornaments, print one printed screw and the white koi, less than 10 g, to test the thread.

| Lid | Parts, by color |
|---|---|
| <img src="fotos/dunas.png" width="220" alt="Dunes"><br>**Dunes** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=dunas&lang=en) | white: [tampa-dunas](stl/tampa-dunas.stl) |
| <img src="fotos/bolhas.png" width="220" alt="Bubbles"><br>**Bubbles** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=bolhas&lang=en) | light blue: [tampa-bolhas](stl/tampa-bolhas.stl) |
| <img src="fotos/carpas.png" width="220" alt="Koi"><br>**Koi** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=carpas&lang=en) | light blue: [tampa-carpas](stl/tampa-carpas.stl)<br>white: [carpa-branca](stl/carpa-branca.stl), [parafuso-prego](stl/parafuso-prego.stl) × 2<br>yellow: [carpa-amarela](stl/carpa-amarela.stl) |
| <img src="fotos/lotus.png" width="220" alt="Lotus"><br>**Lotus** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=lotus&lang=en) | green: [tampa-lotus](stl/tampa-lotus.stl)<br>white: [flor](stl/flor.stl)<br>yellow: [miolo](stl/miolo.stl) |
| <img src="fotos/ondas.png" width="220" alt="Waves"><br>**Waves** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=ondas&lang=en) | aqua: [tampa-ondas](stl/tampa-ondas.stl) |
| <img src="fotos/colinas.png" width="220" alt="Hills"><br>**Hills** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=colinas&lang=en) | green: [tampa-colinas](stl/tampa-colinas.stl) |
| <img src="fotos/kumiko.png" width="220" alt="Kumiko"><br>**Kumiko** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=kumiko&lang=en) | light blue: [tampa-kumiko](stl/tampa-kumiko.stl)<br>white: [trelica](stl/trelica.stl), [parafuso-prego](stl/parafuso-prego.stl) × 3 |
| <img src="fotos/nuvens.png" width="220" alt="Clouds"><br>**Clouds** · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=nuvens&lang=en) | aqua: [tampa-nuvens](stl/tampa-nuvens.stl)<br>white: [nuvens-brancas](stl/nuvens-brancas.stl), [parafuso-prego](stl/parafuso-prego.stl) × 3 |
| <img src="fotos/vagalumes.png" width="220" alt="Fireflies, with the light of pump 7 on"><br>**Fireflies**, with lights · [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&tampa=vagalumes&lang=en) | clear: [tampa-vagalumes](stl/tampa-vagalumes.stl)<br>white: [areia](stl/areia.stl) |

## How to print

PETG, no supports, and do not rotate the parts: they already lie on their flat side. The ready-made plates in this folder have a single color each, for a 220 × 220 mm bed.

| Parts | Walls | Infill |
|---|---|---|
| The nine lids | 3 | 12% |
| Koi, flower, clouds and sand | 3 | 15% |
| Lattice | 3 | 20% |
| Lotus center and printed screw | 4 | 100% |

- **Thread test:** the screw should go into the koi by hand, about three turns. Does it stick? Scale only the screw down 1 to 2% in X and Y in the slicer and try again.
- **Lattice:** clean bed and a slow first layer, because the lines are thin.
- **Fireflies:** use clear, uncolored filament for the lid, because a colored one changes the color of the lights. The sand just cannot be clear, because it hides the strip. The light was worked out with white sand.

## How to assemble

1. **Dunes, bubbles, waves and hills** come out ready.
2. **Koi:** fit each one on its pin, white at the back and yellow at the front. Turn the lid over and tighten one printed screw in each hole with a coin.
3. **Lotus:** put the flower over the hole and screw the center in from above, by hand.
4. **Kumiko and clouds:** lay the white part over the three holes, turn it over and start all three screws before you tighten the first.
5. **Fireflies:** push the sand on from above, with the ten pebbles going through its holes. Four small springs hold it, with no screws and no glue. The lights are explained [below](#the-lights-in-fireflies).
6. **With a printed screw:** stop when the screw touches, with its head slightly inside the lid.
7. **On the machine, unplugged:** remove the two M3 screws on the sides and the old lid. Move the five guide pins to the new lid, fit it and put the M3 screws back.

## The lights in Fireflies

Ten hollow pebbles sit above the ten pumps. When the tower turns, the light travels with it, in the color of the chosen flavor, and stops above that pump. With two floors, half of the pebble belongs to floor 1 and half to floor 2.

- **Lights:** a piece of 20 LEDs of WS2812B strip, 5 V, 60 LEDs per meter, 10 mm, **without a silicone sleeve** (IP20 or IP30). It stands in a groove underneath.
- **Wires:** no new wire climbs the tower. 5 V, GND and one signal already reach the top floor on the flat cable. A 10 cm pigtail starts there and unplugs.
- **Limit:** one or two floors. With three, the cable has no free wire left.
- **Step by step:** the [strip](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#passo-fita), the [pigtail](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#passo-rabicho) and the [connection](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#passo-ligaluz) in 3D. Then [test 12](../../codigo).
- **Shopping:** turn on “With the light lid” on the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) page.

None of this has been built or tested. Have someone who knows electronics look at the circuit before you power it.

## Cleaning

Wash by hand, in warm water. **Not Fireflies:** unplug it and only wipe the top with a damp cloth, because the strip must not get wet. Take the ornaments off now and then, because water can sit underneath. The loose center and screws are small: keep them away from small children.

The editable model is in [modelo-3d](modelo-3d), in the format of Claude's 3D Builds.
