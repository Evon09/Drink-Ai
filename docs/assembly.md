**English** · [Português](montagem.md)

# Assembly

> [!WARNING]
> This project has not been built or tested yet. Take your time, check every measurement and ask someone who knows electronics to look at the circuit before you power it.

The shopping list, with the quantities for your machine, is on the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) page. To see where each part goes, use the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en): it pulls the parts apart, shows their names and has a button that adds the second floor.

## Before you print everything

1. **Choose how many floors.** The lower one works by itself, with the pond on top. Start with it.
2. **Measure the motors and the bottles.** The motor body can be up to 43 mm. The model assumes a 22 mm shaft: with another length, the blade and the pinion must change. The bottle can be up to 62 mm in diameter and 128 mm tall with its cap, or 123 mm if it carries a tag.
3. **Check the bed.** The base and the shell are 216 mm and fit a 220 × 220 mm bed, but without a brim. Print only the first layer of the base and see that it stays on the bed.
4. **Print one pump and one joint.** A complete pump, a guide pin, a neck and a shaft with claw. If the pump draws water and the claw drops in without force, print the rest.

The settings of each part are in [3d](../3d).

## One pump

1. Press the 608 bearing into the pump body, all the way. It should spin freely.
2. Pass the coupler shaft through the bearing, from behind the pump. Line up the flats and press the rotor onto it until the catches click.
3. Put a drop of grease on each rotor axle and slide on the four rollers. They should spin freely.
4. Cut the hose to the length in the [table](parts-and-wiring.md#how-much-tube-to-buy). **It is a single piece with no joints:** it runs from the bottom of the bottle, goes around the pump and carries on to the spout. Leave 35 cm outside at ENTRA (in), which is the bottle side. Turn the rotor by hand and lay the hose in the track.
5. Put the second disk on the tips of the axles. Pass the free end of the hose through the SAI (out) slot in the cover and pull until the cover touches the body.
6. Press the cover onto its two pins, with no screws. As it closes, it locks the hose on both sides: a foot bites it at ENTRA and a wedge on the body holds it at SAI.
7. Pull the hose from both sides. It must not slip. If it does, raise `aperto` (grip) by 0.2 mm in the pump body. If water does not get through, lower it.
8. Dip the ENTRA end in water and turn in the direction of the arrow. Water must come out of SAI (out). Stop and lift the SAI end: the water must not run back. If it does, or if the pump does not draw, print rollers 0.2 mm larger. If it is stiff, 0.2 mm smaller.

![The whole hose in the pump, open and with its cover](img/mangueira.png)

*The pump from below, without its cover and with it.*

Make the others the same way and label each SAI tube with its floor and flavor. Run **[test 3](../codigo)** to measure the ml per turn.

## The lower tower

1. Find which pole of the magnet triggers the hall sensor, at 5 V, **before gluing**. Glue both magnets with that same pole facing out, flush with the blade disk, and the sensor in the tower recess, marked face toward the disk.
2. Set the driver current outside the machine, at 12 V and with no motors connected: 0.50 V at the trimpot. **[Test 2](../codigo)**.
3. Solder one DRV8825 and a 100 µF capacitor, between VMOT and GND, onto a 24 × 34 mm board. It is the same module as on the main board. Slide the board into the rails on the neck. It takes no screws: once everything is in place, the motor keeps it from coming out.
4. Fit both motors on the tower from above, wires toward the center: eight countersunk M3 × 8, flush with the face.
5. Push the blade fully onto the shaft of the outer motor and lock it with the grub screw. On the other motor, press the pinion until it is 4.7 mm from the face.
6. Screw the neck to the tower with four countersunk M3 × 10: two near the center and two on the arm. The neck doubles the thickness of the motor arm. Solder the motor and the sensor to that board. **[Test 4](../codigo)**.
7. Glue the home switch in the front recess of the table, with the lever up and its tip toward pump 1, and pass its wires through the hole next to it.
8. Prepare the infrared sensor before assembly, because its trimpot is hidden afterwards:
   - Cut 9 cm of black electrical tape to 11 mm wide and wrap it around the hub of the bushing wheel, inside the teeth.
   - Straighten the two lamps of the HW-201 until they stand upright on the board, side by side.
   - Solder three 15 cm wires: VCC, GND and OUT. For tuning, connect only VCC to 3V3 and GND.
   - Hold the module 10 mm from the wheel. Its light must turn on at a tooth and off at a gap. Leave the trimpot midway between the point where the tooth goes dark and the point where the gap lights up.
9. Put a little grease on the track and the bearing surface. Lower the tower with its arm away from the front, turning it until the teeth mesh. Raise the bushing from under the table, wheel down, and tighten two M3 × 8, one on each side of the neck. The tower should turn with one finger and stop at the end stop on both sides of the front, without touching the shell.
10. Pass the harness through the bushing, without plugs: 4 wires for the tower motor and 12 for the bus. Leave a loose loop in the well, because the wires twist by 270°, and tie it to the board pin, below the toothed wheel. A loose wire in front of the lamps fools the sensor.

## The base

1. Fix the cup tray from below with two countersunk M3 × 10, and glue the six feet.
2. Fit the bamboo segment on the tray and the spout on the segment, until the buttons click into the holes. Use the segment even with a single floor: without it a cup does not fit.
3. The 86 × 34 mm board carries the ESP32, the 5 V converter, the tower DRV8825 and its capacitor. Put it on the two pins in the well and tighten two M3 × 8 in the other corners. Pass the 12 V lead through the hole in the floor, around the rubber foot, and out between two bottle pads at the back. The supply stays on the table, outside the machine.
4. Glue the shell switch on the front support, lever up. Lower the HW-201 upright into the two rails at the front of the well, lamps at the top and facing the center. It only slides in, with no screws.
5. Connect the wires as in the [diagram](parts-and-wiring.md#wiring). **[Test 5](../codigo)**.
6. Put the table on the base, still without the pumps, with the home switch at the front and three M3 × 16. Run **[test 6](../codigo)** and **test 10**, which teaches the tower sensor. Unplug it and take the table off again.
7. If you want the tags, lay their wires now in the floor groove and in the raceways of the well, and slide the reader board into its two slots.
8. Lower the pumps with the slot lined up **sideways to the center**. Lay each SAI tube in a lane of the floor combs, up to the front door, half on each side. Each pump drops onto a rail at the edge and a pin in the floor, with no screws.
9. Line up the blade and all the slots sideways to the center. Lower the table with the home switch at the front and tighten three M3 × 16, turning the tower to reach them.
10. Tape the tube ends together, pass the bundle through the spout and put each tube in a hole of the nozzle, sticking out 3 mm. It only pushes on, with no glue.
11. Turn the tower by hand: the blade passes through all ten slots without scraping.
12. Lower the shell straight down, with its hollow facing the front and the ENTRA tubes coming out of the arches. Press each one into its rail with a finger. Two countersunk M3 × 8, one on each side, near the lower edge.
13. Fill each bottle pad with 5 mm of water for an hour. If it leaks, print it with more walls. Then hook its tongue under the base.

## Another floor

The body is the same as the lower one, with three differences: the tower only takes the outer motor, there is no home switch, and the bushing is replaced by the **shaft with claw**, with the 10-wire harness inside it.

1. Screw the four guide pins under the base, by hand or with a coin. Their thread is printed.
2. Put a post in the eye of each lower bottle pad. The upper pads rest on them and on top of the lower shell.
3. **Unplug it.** Get help: one person holds the floor while the other plugs in the 10-way connector.
4. Lower it with the four pins in their cups. It stops 6 mm above. Through the hole at the top, turn the claw by hand until it drops in. There is only one position. If it jams, do not force it: the blade is out of line.
5. Tighten two countersunk M3 × 8 from outside, one on each side, just below the joint. They go into the groove of the pins and hold the floor.
6. Pass the tubes of the new floor through the opening at the back of the bamboo, to the nozzle.
7. In [ajustes.h](../codigo/libraries/DrinkAi/src/ajustes.h), change `ANDARES` (floors). **[Test 8](../codigo)**.

## The top

1. Push the shoot onto the top of the bamboo.
2. Put the microswitch in the top holder. Solder C to LOOP and NO to EN on the last plug. The holder pushes into two holes in the last neck, with no screws. Without the pond, the motors should stay off.
3. Screw five guide pins under the pond by hand: four at the edge and one in the center, which presses the switch. Glue the stones.
4. Close it with two M3 × 8 from outside, as between floors.
5. Drill each bottle cap: 4 mm for the tube and 1.5 mm for air. Label, fill, and push the tube to the bottom.

## The bottle tags (optional)

1. Stick copper tape on both tongues of each reader, with a 0.7 mm drop of solder at the tip. Solder the wires and cover them with hot glue.
2. Fit the reader into the two shallow holes in the pad, with the wires in the channel. The tongues should give and spring back.
3. On each tag, lay the resistor in its hollow and pass the legs through the holes. Stick the two copper tape rings underneath and solder one leg to each. Measure between the rings.
4. Stick the tag under the bottle with double-sided tape, well centered.
5. Write your flavors in [Etiquetas.h](../codigo/libraries/DrinkAi/src/Etiquetas.h) and run **[test 11](../codigo)**.

Keep the contacts dry. When wet or dirty, the reader says it did not recognize the bottle, and the machine does not use that pump.

## Before you drink

Wash everything with warm water and mild detergent, rinse well, and run **[test 7](../codigo)** with plain water.
