**English** · [Português](README.pt.md)

# 8. Low cost

<img src="foto.png" width="420" alt="Round machine with eight bottles around it">

A single motor for eight flavors. One way it carries the moon to the flavor; the other way it turns the pump underneath. The bottles are reused water bottles, and everything prints from a single roll.

**[Spin in 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=en)** · **[Step-by-step assembly](assembly.md)** · **[Print files](3d)**

| | Low cost | Stacked garden, one floor |
|---|---|---|
| Flavors | 8 | 10 |
| Motors | 1 | 2 |
| Screws | 10 | 27 |
| Filament | one roll | four rolls |
| Buying everything | about €76 | about €202 |
| Can grow later | no | yes |

The €76 is from December 2026, with a whole roll of filament and without shipping. Already have a motor and a driver? About €60. Also have the 12 V supply with the same plug? About €47.

> [!WARNING]
> **It has not been printed, built or tested yet, and the program that picks the flavor is missing.** The [02-motor](../../codigo/02-motor) test only proves the mechanics. Three things this design asks for:
> - **An enclosed motor gets hot.** Wire EN to GPIO 4, set the driver to 0.50 V and test for 5 minutes at most.
> - **Tube close to the board.** One of them passes over it, so look for drips, always with the supply unplugged.
> - **Only use tube and essences sold as food grade.**

## What to buy

| Item | Quantity |
|---|---|
| 30-pin ESP32 DevKit V1 | 1 |
| NEMA17 motor, body up to 48 mm | 1 |
| DRV8825 driver with heatsink | 1 |
| 12 V, 2 A plug-in supply, 5.5 × 2.1 mm plug, center positive | 1 |
| 5.5 × 2.1 mm panel DC jack, with nut | 1 |
| Mini 12 V to 5 V converter, 1 A or more | 1 |
| Lever microswitch, KW12-3 type | 1 |
| 100 µF, 35 V capacitor | 1 |
| Fiberglass (FR4) perfboard, 7 × 9 cm | 1 |
| 16-hole female header strip | 2 |
| 8-hole female header strip | 2 |
| 40-way male pin strip | 1 |
| Jumper cap | 1 |
| 2-way terminal block, 5 mm | 1 |
| Lead with a 2-way female plug, 2.54 mm | 1 |
| 0.5 mm² wire, red and black | 50 cm + 50 cm |
| Thin signal wire, 26 AWG | 1.5 m |
| Food-grade silicone tube, 2 × 4 mm | 4.4 m |
| Reused 0.5 L PET bottle | 8 |
| M3 × 8 countersunk screw | 10 |
| PETG, a single color | 615 g |

Plus lead-free solder, electrical tape, masking tape and a little white petroleum jelly from the pharmacy.

## Parts to print

All in PETG and in one color each, without supports, on any printer with a 220 × 220 mm bed. Use a single roll, or one color per part: try the palettes in the 3D model.

| File | Part | Quantity | Walls | Infill |
|---|---|---|---|---|
| [base](3d/stl/base.stl) | Base with a sand garden | 1 | 3 | 20% |
| [coluna](3d/stl/coluna.stl) | Column with an alcove for the glass | 1 | 3 | 15% |
| [prato](3d/stl/prato.stl) | Plate for the eight pumps | 1 | 3 | 12% |
| [tampa](3d/stl/tampa.stl) | Top plate with sand rails | 1 | 3 | 25% |
| [braco](3d/stl/braco.stl) | Moon arm with two latches | 1 | 4 | 60% |
| [sol](3d/stl/sol.stl) | Sun: motor gear | 1 | 4 | 30% |
| [lua](3d/stl/lua.stl) | Moon that picks the flavor | 1 | 3 | 30% |
| [cobertura](3d/stl/cobertura.stl) | Cover with a wave garden | 1 | 3 | 100% |
| [rotor](3d/stl/rotor.stl) | Pump rotor | 8 | 4 | 50% |
| [rolete](3d/stl/rolete.stl) | Roller | 32 | 4 | 100%, 0.12 mm layers |
| [aro](3d/stl/aro.stl) | Bottle ring | 8 | 3 | 20% |

- **Start with one pump:** the plate, one rotor and four rollers. Only print the rest if it holds when you blow.
- **Rollers:** upright, with a 5 mm brim. On the ready-made plates they share the bed with other parts; if your slicer does not take a different layer height on the same plate, print the 32 separately.
- **Ready-made plates:** the eight in [3d](3d) make the whole machine.
