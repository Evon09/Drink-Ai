**English** · [Português](README.pt.md)

# Stacked garden, with the supply inside

The same machine as the current version, with the **supply in a plinth under it**. Only the power cord leaves the machine.

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en"><img src="foto.png" width="420" alt="Two-floor machine standing on a plinth"></a></p>

[See it in 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en) · [3D circuit guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en) · [Shopping list](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=en) · [Print files](3d)

| | Supply inside (this one) | [Supply outside](../../docs/assembly.md) (current) |
|---|---|---|
| Where the 230 V is | In the plinth, under the bottles | In a small box, away from the water |
| Height | 28 mm more | Lower |
| Cup | Up to 160 mm | Up to 130 mm |
| Screws on the first floor | 27 | 29 |
| Buying everything, with 10 pumps | About €203 | About €206 |
| To reach the board | Lift the floor off the plinth | Open the tray, three screws |

**Choose the supply outside** if you can: if a bottle leaks, the water falls away from the 230 V. Choose this one if you want a single piece on the counter.

> [!WARNING]
> This project has not been built or tested yet. Take your time and check every measurement.
>
> **There is 230 V inside the plinth, and a mistake there can cause a shock or a fire.** If you have never worked with mains wiring, have an electrician do that part. Either way, ask one to check it before you power it.

## Printing

The [ready-made plates](3d) are for an Ender 3. These parts exist only here. The others use the same settings as the [main list](../../3d/README.md), but download the files from this folder.

| File | Part | Color | One floor | Each extra floor | Walls | Infill |
|---|---|---|---|---|---|---|
| [rodape](3d/stl/rodape.stl) | Power plinth | white | 1 | | 4 | 15% |
| [telhado](3d/stl/telhado.stl) | Supply roof | yellow | 1 | | 4 | 60% |
| [tampa-rede](3d/stl/tampa-rede.stl) | Mains cover | yellow | 1 | | 4 | 60% |
| [gomo](3d/stl/gomo.stl) | 166 mm bamboo segment, starts at the table | green | 1 | | 4 | 30%, needs support |
| [gomo-138](3d/stl/gomo-138.stl) | 138 mm bamboo segment | green | | 1, third floor only | 4 | 30%, needs support |
| [poste](3d/stl/poste.stl) | 170 mm bamboo post | green | | 1 per pad, second floor | 4 | 20% |
| [poste-142](3d/stl/poste-142.stl) | 142 mm bamboo post | green | | 1 per pad, third floor | 4 | 20% |

The plinth, the roof and the cover hold the 230 V. Ordinary PETG can feed a fire: if you find a filament that does not spread flame (V-0), use it for those three parts.

## Assembly

The shopping list, with the quantities for your machine, is on the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=en) page. To see where each part goes, use the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en): it pulls the parts apart, shows their names and has a button that adds the second floor. For the cables, open the [3D circuit guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en).

**The machine goes together as five modules, one at a time, on the bench:**

| Module | What it holds | How it joins the rest |
|---|---|---|
| Plinth | Supply, power cord and main board | Sits under everything |
| Pumps | Ten alike, they click shut | Rail and pin, no screws |
| Tower | Motors and floor board | Two screws |
| Floor | Base, pumps, tower and shell | Five plugs and two screws |
| Top | Pond, stones and switch | One plug and two screws |

All the soldering happens on the bench. Inside the machine there are only plugs.

### Before you print everything

1. **Choose how many floors.** The lower one works by itself, with the pond on top. Start with it.
2. **Measure the supply.** The plinth, the roof and the mains cover assume 85 × 58 × 33 mm. Is yours different? Change it before printing.
3. **Measure the motors and the bottles.** The motor body can be up to 43 mm. The model assumes a 22 mm shaft: with another length, the blade and the pinion must change. The bottle can be up to 62 mm in diameter and 128 mm tall with its cap, or 123 mm if it carries a tag.
4. **Check the bed.** The plinth, the base and the shell fit a 220 × 220 mm bed, but without a brim. The shell takes 219 mm: do not rotate it on the bed. Print only the first layer of the base and see that it stays on the bed.
5. **Print one pump and one joint.** A complete pump, a guide pin, a neck and a shaft with claw. If the pump draws water and the claw drops in without force, print the rest.

The settings of each part are in [Printing](#printing), above.

### The boards

In 3D: [see the boards and cables being built in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-corta).

Solder everything first. The [guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-s12) shows every wire with the pin and hole at both ends. The [diagram](../../docs/parts-and-wiring.md#wiring) shows it all on one page.

1. **Main board.** Cut 60 × 80 mm from the perfboard. Solder sockets for the ESP32 and the driver, the 12 V terminal, the fuse holder with its 2.5 A fuse, the 5 V converter, under the ESP32, and six named plugs: ANDARES (floors), FRASCOS (bottles), TORRE (tower), SENSOR, ZERO (home) and CASCA (shell).
2. **5 V jumper.** Solder two pins between the converter output and the ESP32 VIN. Put the cap on only after you measure 5.0 V, and take it off whenever you use USB with the 12 V on.
3. **Floor boards.** They are all the same, 40 × 34 mm, with a socketed DRV8825, a 100 µF capacitor between VMOT and GND, and four plugs: ENTRA (in), SAI (out), motor and sensor.
4. **Check with the multimeter.** 12 V and GND must not beep together on any board.
5. **Set the drivers** outside the machine, at 12 V and with no motor: 0.50 V at the trimpot. **[Tests 1 and 2](../../codigo)**.
6. **Flat cables.** Press the plugs on with smooth-jaw pliers. The red wire is always way 1.

**Tracks and jumpers.** Perfboard comes with no tracks: you make them with bare wire, laid flat and soldered hole by hole, on the solder side. Where one crosses another, use a jumper: insulated wire, soldered only at its ends, over the tracks. There are 27 on the main board and 12 on each floor board. The [guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-trilhas) shows them one by one, with the length to cut.

| Main board, solder side | Floor board, solder side |
|---|---|
| ![Map of the tracks and jumpers of the main board](../../docs/img/trilhas-principal.png) | ![Map of the tracks and jumpers of the floor board](../../docs/img/trilhas-andar.png) |

You are looking at the board from below: row 1 is at the bottom, and the letters keep the same order.

![The main board, a floor board and the supply](img/eletronica.png)

### The plinth

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-deita).

> [!CAUTION]
> Nothing goes into the wall until the mains cover is screwed on. The green and yellow earth wire is mandatory: your supply has a metal case.

1. Stick the six feet underneath. If you want the tags, slide the reader board flat into the two rails on the right side and connect the wires of the pads to it, in pump order. They come through slots in the wall and grooves in the floor, some of them under the main board: that is why they go in first.
2. Tilt the main board, push its outer edge under the two tabs and lay it down. It drops behind two bumps, with no screws, with the USB facing the window.
3. Put the PG9 cable gland in the hole at the back, with its nut inside. Pass the power cord and leave 1 cm of its jacket inside. Tighten until the jacket does not slip, even when you pull hard. The jacket holds the cord, never the wires.
4. Set the supply in its cradle, with its screws facing the cord. It only rests there: the roof holds it.
5. Crimp an insulated fork on each wire and connect it to the supply:
   - **Live, brown:** L terminal.
   - **Neutral, blue:** N terminal.
   - **Earth, green and yellow:** earth terminal. Leave this one 2 cm longer: if the cord is pulled, it is the last to come off.
6. Connect red to +V and black to −V, and both to the blue terminal on the board. Pull each wire: none may come out. If the supply has a small 115/230 switch, set it to 230.
7. With everything out of the wall, measure the earth: under 1 Ω between the earth pin of the plug and the supply case.
8. Put the back of the yellow roof under the two claws and lower the front. The blade inside it keeps the mains apart from the 12 V. Close the mains cover with three M3 × 10: it also holds the roof down.
9. **Have an electrician check it.** Then take the ESP32 and the drivers out of their sockets, and the cap off the jumper. Plug into an earthed socket protected by a residual-current device. Measure 12 V at the terminal and set the converter to 5.0 V. Put the cap on only after you unplug it.
10. Leave the supply on for half an hour. The roof may get warm. If you cannot keep your hand on it, unplug it and look for the cause. Then unplug it and fit the modules. That test has almost no load: repeat it with the finished machine pumping water for an hour, with someone nearby.
11. Leave the cup tray on the table, lift the front of the plinth and lower it: the two pins on the tray go in from below. Fit the 166 mm bamboo segment, the longest one, on the tray and the spout on the segment, until the buttons click.

Stick a label on the plinth: **230 V, unplug before opening.**

![The plinth, open and closed](img/rodape.png)

### One pump

1. Press the 608 bearing into the pump body, all the way. It should spin freely.
2. Pass the coupler shaft through the bearing, from behind the pump. Line up the flats and press the rotor onto it until the catches click.
3. Put just a speck of grease on each rotor axle, wipe off the excess and slide on the four rollers. They should spin freely. The grease must not touch the hose.
4. Cut the hose to the length in the [table](../../docs/parts-and-wiring.md#how-much-tube-to-buy). **It is a single piece with no joints:** it runs from the bottom of the bottle, goes around the pump and carries on to the spout. Leave 35 cm outside at ENTRA (in), which is the bottle side. Turn the rotor by hand and lay the hose in the track.
5. Put the second disk on the tips of the axles. Pass the free end of the hose through the SAI (out) slot in the cover and pull until the cover touches the body.
6. Press the cover onto its two pins, with no screws. As it closes, it locks the hose on both sides: a foot bites it at ENTRA and a wedge on the body holds it at SAI.
7. Pull the hose from both sides. It must not slip. If it does, raise `aperto` (grip) by 0.2 mm in the pump body. If water does not get through, lower it.
8. Dip the ENTRA end in water and turn in the direction of the arrow. Water must come out of SAI (out). Stop and lift the SAI end: the water must not run back. If it does, or if the pump does not draw, print rollers 0.2 mm larger. If it is stiff, 0.2 mm smaller.

![The whole hose in the pump, open and with its cover](../../docs/img/mangueira.png)

*The pump from below, without its cover and with it.*

Make the others the same way and label each SAI tube with its floor and flavor. Run **[test 3](../../codigo)** to measure the ml per turn.

### The lower tower

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-andar).

1. Find which pole of the magnet triggers the hall sensor, at 5 V, **before gluing**. Glue both magnets with that same pole facing out, flush with the blade disk, and the sensor in the tower recess, marked face toward the disk. Put a 3-way plug on the sensor.
2. Fit both motors on the tower from above, wires toward the center: eight countersunk M3 × 8, flush with the face. Each motor ends in a 4-way plug.
3. Push the blade fully onto the shaft of the outer motor and lock it with the grub screw. On the other motor, press the pinion until it is 4.7 mm from the face.
4. Slide the floor board into the rails on the neck, with no screws. Screw the neck to the tower with four countersunk M3 × 10.
5. Plug in the cables:
   - **Link cable**, 40 cm, a plug at each end: from ENTRA to the main board, down the center of the tower.
   - **Waiting cable**, 20 cm: from SAI to the top of the neck, with a socket at its end. That is where the next floor, or the top switch, plugs in.
   - The pump motor and the sensor, on the same board. The tower motor cable goes down the center. **[Test 4](../../codigo)**.
6. Glue the home switch in the front recess of the table, with the lever up and its tip toward pump 1. Pass its 40 cm wires through the hole next to it, and only then click them into the plug.
7. Prepare the infrared sensor before assembly, because its trimpot is hidden afterwards:
   - Cut 9 cm of black electrical tape to 11 mm wide and wrap it around the hub of the bushing wheel, inside the teeth.
   - Bend the two lamps of the HW-201 until they stand upright on the board, side by side, and the three pins to the same side.
   - Make a 40 cm three-wire cable with the SENSOR plug at its end. For tuning, connect only VCC to 3V3 and GND.
   - Hold the module 10 mm from the wheel. Its light must turn on at a tooth and off at a gap. Leave the trimpot midway between the point where the tooth goes dark and the point where the gap lights up.
8. Put a little grease on the track and the bearing surface. Pass both cables through the bearing and lower the tower with its arm away from the front, turning it until the teeth mesh.
9. The bushing has a slit: wrap it around the cables from below and push it up. The plugs can stay on. Tighten two M3 × 8, one on each side of the neck. The tower should turn with one finger and stop at the end stop on both sides of the front, without touching the shell.

### The lower floor

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-ir).

1. Screw three guide pins under the base, by hand or with a coin. The fourth hole, at the back left, stays empty: the mains run right below it.
2. Glue the shell switch on the front support, lever up. Lower the HW-201 upright into the two rails at the front of the well, lamps at the top and facing the center.
3. Drop the SENSOR, ZERO and CASCA cables through the opening next to the large window, together with the two from the tower. The largest plug passes whole.
4. **Test before the pumps go in.** Put the table on the base, with the home switch at the front and three M3 × 16. Stand the floor next to the plinth and connect the plugs. Use USB with the 5 V jumper off. Run **[tests 5, 6 and 10](../../codigo)**, unplug it from the wall and take the table off again.
5. Lower the pumps with the slot lined up **sideways to the center**. Lay each SAI tube in a lane of the floor combs, up to the front door, half on each side. Each pump drops onto a rail at the edge and a pin in the floor, with no screws.
6. Line up the blade and all the slots sideways to the center. Lower the table with the home switch at the front and tighten three M3 × 16, turning the tower to reach them.
7. Turn the tower by hand: the blade passes through all ten slots without scraping.
8. Leave the tower halfway through its turn and tie the five cables with a cable tie through the hole next to the opening. That way they twist only inside the hollow neck, and do not rub on the supply roof.
9. Lower the shell straight down, with its hollow facing the front and the ENTRA tubes coming out of the arches. Press each one into its rail with a finger. Two countersunk M3 × 8, one on each side, near the lower edge.
10. **Unplug it from the wall.** With the floor standing next to the plinth, connect the five plugs by name: ANDARES, TORRE, SENSOR, ZERO and CASCA. None fits backward. FRASCOS comes from the reader and is already connected. Lay the spare cable over the board. A loose wire in front of the lamps fools the sensor.
11. Lower the floor with its three pins into the cups of the plinth: the supply roof goes into the window of the base. Tighten two M3 × 8 from outside, one on each side.
12. Tape the tube ends together, pass the bundle through the spout and put each tube in a hole of the nozzle, sticking out 3 mm. It only pushes on, with no glue.
13. Fill each bottle pad with 5 mm of water for an hour. If it leaks, print it with more walls. The lower ones sit on the table: push the tongue under the plinth. The power cord leaves at the back, between two bottles.

### Another floor

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-cima).

The body is the same as the lower one, with three differences: the tower only takes the outer motor, there is no home switch or infrared sensor, and the bushing is replaced by the **shaft with claw**.

1. Screw the four guide pins under the base.
2. Pass the flat cable through the shaft with claw while its lower plug is still off, then press the plug on. It is the only one you press in place.
3. Put a post in the eye of each lower bottle pad: 170 mm on the first floor, because it starts at the table, and 142 mm on the others. The upper pads rest on them and on top of the lower shell.
4. **Unplug it from the wall.** Take the pond off and pull out the top switch plug. Get help: one person holds the new floor while the other plugs its cable into that same socket.
5. Lower it with the four pins in their cups. It stops 6 mm above. Through the hole at the top, turn the claw by hand until it drops in. There is only one position. If it jams, do not force it: the blade is out of line.
6. Tighten two countersunk M3 × 8 from outside, one on each side, just below the joint. They go into the groove of the pins and hold the floor.
7. Pass the tubes of the new floor through the opening at the back of the bamboo, to the nozzle. With tags, also connect the 10-way cable: it leaves the reader through the notch at the front of the plinth and goes up inside the bamboo. The reader of this floor stands upright, in the cradle of the well.
8. In [ajustes.h](../../codigo/libraries/DrinkAi/src/ajustes.h), change `ANDARES` (floors). **[Test 8](../../codigo)**.

**To lift the machine,** take off the bottles and the cup and hold it by the plinth, with both hands. Never by the bottle pads.

### The top

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-topo).

1. Push the shoot onto the top of the bamboo. With three floors, a 138 mm segment goes in first.
2. Solder two 12 cm wires to the microswitch, at C and NO. On the other end of each wire, crimp a loose contact from the JST kit and cover it with heat-shrink tubing. They go on pins 8 (LOOP) and 9 (EN) of the socket left free at the last neck. Those pins sit diagonally, so a 2-way plug does not fit. The holder pushes into two holes, with no screws. Without the pond, the motors should stay off.
3. Screw five guide pins under the pond by hand: four at the edge and one in the center, which presses the switch. Glue the stones.
4. Close it with two M3 × 8 from outside, as between floors.
5. Drill each bottle cap: 4 mm for the tube and 1.5 mm for air. Label, fill, and push the tube to the bottom.

#### To look inside

Without the pond, the top switch opens and the machine stops. It is there so nobody puts a hand on the turning blade or runs the machine open. Want to watch it work? Use the [peek clip](../9-sem-rodape/3d/stl/grampo-olhar.stl) from version 9, which fits here too:

1. Take the pond off and push the clip into the two holes of the top holder. It keeps the switch pressed.
2. Look, but do not touch. What is uncovered is 12 V and turning parts. Tie back your hair and keep children away.
3. Take the clip out to close. Its handle is taller than the pond, so the machine does not close with the clip left in.

### The light lid (optional)

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-fita). For one or two floors, with the [Fireflies](../../3d/tampas) lid in place of the pond.

1. **Strip:** cut 20 LEDs. At its start, solder three 25 cm wires and the 100 µF capacitor, with the stripe on GND. The wires end in one half of the 3-way plug.
2. Stick the strip upright on the inner wall of the groove, lights facing out. The first LED sits next to where the wires come in. Lay the wires, the capacitor and the plug in their pockets, and push the white sand on from above.
3. **Pigtail:** three flexible 10 cm wires on the other half of the plug. The 5 V one takes the PTC and the diode, with the stripe toward the lid. The data one takes the 330 Ω resistor. On the other end, a loose contact on each wire.
4. **Unplug the machine.** On the waiting socket, push GND onto pin 6, 5 V onto pin 7 and data onto pin 11. Check with the multimeter: a wrong pin can send 12 V to the strip and to the ESP32.
5. Join the plug, close the lid and turn the tower by hand, end to end. The pigtail must not pull tight.
6. In [ajustes.h](../../codigo/libraries/DrinkAi/src/ajustes.h), set `LUZES` to 1. **[Test 12](../../codigo)**.

### The bottle tags (optional)

In 3D: [see these cables in the guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en#passo-etiqueta).

1. Stick copper tape on both tongues of each reader, with a 0.7 mm drop of solder at the tip. Solder the wires, cover them with hot glue and give each pad a 3-way plug.
2. Fit the reader into the two shallow holes in the pad, with the wires in the channel. The tongues should give and spring back.
3. On each tag, lay the resistor in its hollow and pass the legs through the holes. Stick the two copper tape rings underneath and solder one leg to each. Measure between the rings.
4. Stick the tag under the bottle with double-sided tape, well centered.
5. Write your flavors in [Etiquetas.h](../../codigo/libraries/DrinkAi/src/Etiquetas.h) and run **[test 11](../../codigo)**.

Keep the contacts dry. When wet or dirty, the reader says it did not recognize the bottle, and the machine does not use that pump.

### Before you drink

Wash everything with warm water and mild detergent, rinse well, and run **[test 7](../../codigo)** with plain water. On the first floor, the first dose only fills the hose: 2.5 to 3.1 ml stays in it.

- **Food flavoring only.** Use liquid flavoring made for drinks, at the dose on its label. Essential oil will not do: it does not mix with water and can be harmful.
- **Cleaning.** Run warm water with detergent through the hoses and rinse at every change of flavor, and also before you leave the machine unused. See a dark stain or notice an odd smell? Throw the liquid away and replace the hose.
- **Shelf life.** Go by the label of the flavoring, counted from when you opened it. Write the date on the bottle.
