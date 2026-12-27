**English** · [Português](montagem.md)

# Assembly

> [!WARNING]
> This project has not been built or tested yet. Take your time, check every measurement and ask someone who knows electronics to look at the circuit before you power it.

The shopping list is in [parts-and-wiring.md](parts-and-wiring.md). To see where each part goes, use the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en): it pulls the parts apart and shows their names.

## Before you print everything

1. **Choose how many floors.** The lower one works by itself, with the pond on top. Start with it.
2. **Measure the motors and the bottles.** The motor body can be up to 43 mm. The model assumes a 22 mm shaft: with another length, the blade and the pinion must change. The bottle can be up to 62 mm in diameter and 128 mm tall with its cap.
3. **Check the bed.** The base and the shell are 216 mm and fit a 220 × 220 mm bed, but without a brim. Print only the first layer of the base and see that it stays on the bed.
4. **Print one pump and one joint.** A complete pump, a guide pin, a neck and a shaft with claw. If the pump draws water and the claw drops in without force, print the rest.

The settings of each part are in [3d](../3d).

## One pump

1. Press the 608 bearing into the pump body, all the way. It should spin freely.
2. Put the M3 nut at the bottom of the coupler slot and pass the coupler shaft through the bearing, from behind the pump.
3. Put the four rollers between the two rotor disks. Tighten the 4 countersunk M3 × 16 slowly and stop while each roller still spins freely.
4. Line up the flats of the shaft with the rotor hole and tighten the center M3 × 30 into the nut.
5. Cut 1 m of tube, with no joints (1.2 m for a third floor). Leave 35 cm on the ENTRA (in) side, in the notch at the edge. Turn the rotor by hand and lay the tube in the track. The other end leaves through the long slot in the cover, with no kinks.
6. Close the cover with three M3 × 10.
7. Dip the ENTRA end in water and turn in the direction of the arrow. Water must come out of SAI (out). If it does not draw, print rollers 0.2 mm larger. If it is stiff, 0.2 mm smaller.

Make the others the same way and label each SAI tube with its floor and flavor. Run **[test 3](../codigo)** to measure the ml per turn.

## The lower tower

1. Fit both motors from above, wires toward the center: eight countersunk M3 × 8, flush with the face.
2. Find which pole of the magnet triggers the hall sensor, at 5 V, **before gluing**. Glue both magnets with that same pole facing out, flush with the blade disk, and the sensor in the tower recess, marked face toward the disk.
3. Push the blade fully onto the shaft of the outer motor and lock it with the grub screw. On the other motor, press the pinion until it is 4.7 mm from the face.
4. Set the driver current outside the machine, at 12 V and with no motors connected: 0.50 V at the trimpot. **[Test 2](../codigo)**.
5. Put the pump driver on its spacer, on the tower, with four M3 × 8. Solder the motor, the sensor and the 100 µF capacitor. **[Test 4](../codigo)**.
6. Screw on the neck with four countersunk M3 × 8, window facing the driver.
7. Glue the home switch in the front recess of the table, lever up, and pass its wires through the hole next to it.
8. Put a little grease on the track and the bearing surface. Lower the tower, turning it until the teeth mesh. Raise the bushing from under the table and tighten four M3 × 8 from the side, into the neck. The tower should turn with one finger.
9. Pass the harness through the bushing, without plugs: 4 wires for the tower motor and 12 for the bus. Leave a loose loop in the well, because the wires twist by 270°.

## The base

1. Fix the cup tray from below with two countersunk M3 × 10, and glue the six feet.
2. Fit the bamboo segment on the tray and the spout on the segment, with four countersunk M3 × 8 per joint. Use the segment even with a single floor: without it a cup does not fit.
3. Fix the board in the well with four M3 × 6 and pass the 12 V lead through the hole in the floor.
4. Glue the shell switch on the front support, lever up.
5. Connect the wires as in the [diagram](parts-and-wiring.md#wiring). **[Test 5](../codigo)**.
6. Put the table on the base, still without the pumps, with the home switch at the front and three M3 × 16. Run **[test 6](../codigo)**, unplug it and take the table off again.
7. Lower the pumps with the slot lined up **sideways to the center**. The SAI tubes run under them to the front door, half on each side. Fix each pump with a countersunk M3 × 8 from outside.
8. Line up the blade and all the slots sideways to the center. Lower the table with the home switch at the front and tighten three M3 × 16, turning the tower to reach them.
9. Tape the tube ends together, pass the bundle through the spout and put each tube in a hole of the nozzle, sticking out 3 mm. It only pushes on, with no glue.
10. Turn the tower by hand: the blade passes through all ten slots without scraping.
11. Lower the shell straight down, with its hollow facing the front and the ENTRA tubes coming out of the arches. Four countersunk M3 × 8, near the lower edge.
12. Fill each bottle pad with 5 mm of water for an hour. If it leaks, print it with more walls. Then hook its tongue under the base.

## Another floor

The body is the same as the lower one, with three differences: the tower only takes the outer motor, there is no home switch, and the bushing is replaced by the **shaft with claw**, with the 10-wire harness inside it.

1. Screw the four guide pins under the base, with an M3 × 20 in each and the small side hole facing out.
2. Put a post in the eye of each lower bottle pad. The upper pads rest on them and on top of the lower shell.
3. **Unplug it.** Get help: one person holds the floor while the other plugs in the 10-way connector and passes the tubes through the spout.
4. Lower it with the four pins in their cups. It stops 6 mm above. Through the hole at the top, turn the claw by hand until it drops in. There is only one position. If it jams, do not force it: the blade is out of line.
5. Tighten four countersunk M3 × 10 from outside, just below the joint.
6. In [ajustes.h](../codigo/libraries/DrinkAi/src/ajustes.h), change `ANDARES` (floors). **[Test 8](../codigo)**.

## The top

1. Push the shoot onto the top of the bamboo.
2. Put the microswitch in the top holder. Solder C to LOOP and NO to EN on the last plug. Fix it to the neck of the last floor with two M3 × 6. Without the pond, the motors should stay off.
3. Screw five guide pins under the pond with M3 × 16: four at the edge and one in the center, which presses the switch. Glue the stones.
4. Close it with four M3 × 10 from outside.
5. Drill each bottle cap: 4 mm for the tube and 1.5 mm for air. Label, fill, and push the tube to the bottom.

Wash everything with warm water and mild detergent, rinse well, and run **[test 7](../codigo)** with plain water.
