**English** · [Português](projeto.md)

# Parts and wiring

One ESP32, one motor that turns the tower and one pump motor per floor. Each flavor has its own printed peristaltic pump and its own 250 ml bottle.

It has not been built or tested yet.

**3D circuit guide:** [connect the cables step by step](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en), see [what each part is for](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#pecas), with real photos, or click any wire in the [schematic](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#esquema).

## How it works

1. In the middle of each floor there is a tower with a motor facing down. A blade goes on its shaft.
2. Up to 10 pumps sit around it, each with a slot on top. When all the slots are lined up, the blade passes through them as the tower turns.
3. The tower stops over the pump you chose and the blade turns it. The rollers squeeze the tube and push the flavor to the cup.
4. The towers of all the floors lock together with a claw, so one motor turns them all.

The blade always ends lined up with the slot. That is why the dose moves in half turns, about 0.125 ml each.

## Parts for one floor with 10 pumps

**For another size:** the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) page redoes the list for the floors and pumps you pick, and downloads it as a spreadsheet, with links to the shops.

| Part | Qty | Approx. € |
|---|---|---|
| NEMA17 motor (the design uses the JOY-IT NEMA17-04, 1.68 A) | 2 | 24 |
| ESP32 board with a **WROOM** module, the **30-pin** one: two rows of 15, 25.4 mm apart | 1 | 10.9 |
| DRV8825 driver | 2 | 7.8 |
| Metal 12 V 5 A switching supply, with 5 screw terminals, 85 × 58 × 33 mm | 1 | 9 |
| Earthed power cord with a plug, 3 × 0.75 mm², PG9 cable gland with nut and red fork terminals | 1 | 6.1 |
| 1 m 12 V cable with a 5.5 × 2.1 mm male plug, and a 30 cm pigtail with the female jack, both 18 or 20 AWG | 1 | 3.5 |
| Mini 12 V to 5 V converter, 22 × 17 mm | 1 | 1.4 |
| 9 × 15 cm perfboard: it gives the 60 × 80 mm main board and the floor boards | 1 | 1.6 |
| 16-way flat cable, 3 plugs and 4 box headers, JST-XH plugs and female header strips | | 14.2 |
| Terminal, fuse holder, 2.5 A slow fuse, jumper pins and cap | | 6.3 |
| A1120 or A3144 hall sensor, two 5 × 2 mm magnets, 3 KW12-3 microswitches, resistors and two 100 µF, 35 V capacitors | | 12.2 |
| HW-201 infrared module, with three wires | 1 | 1.5 |
| 608 bearing | 10 | 6.9 |
| Food-grade silicone tube, 2 mm inside and 4 mm outside | 10 m | 9 |
| 250 ml PET bottle, food grade, up to 62 mm in diameter | 10 | 10 |
| M3 screws | 29 | 3.4 |
| 0.5 mm² and 26 AWG wire, cable ties, 10 stick-on feet, white grease, glue, heat-shrink and black electrical tape | | 14.3 |
| PETG filament, one 1 kg spool of each color. It uses 2.1 kg, waste included | 4 spools | 64 |
| **Total, before shipping** | | **206** |

Prices are from December 28, 2026, with VAT and in whole packs. Most were seen at Mauser and Botnroll, two shops in Portugal. The supply, 12 V cables, magnets, flat cable, wire, tube, bottles and some of the screws are estimates. With a single filament color the total drops to about €190. You can start with 2 or 3 pumps and add the rest later. An L-shaped micro-USB cable, with a plug up to 11 mm deep, is optional: it stays in the ESP32, so you can update the program without opening anything.

**Each extra floor:** 1 NEMA17, 1 DRV8825 with its capacitor, 1 hall sensor, 2 magnets, one 40 × 34 mm board with its plugs, 60 cm of flat cable, and what its pumps need (bearing, tube and bottle).

### Bottle tags (optional)

Each bottle carries a resistor of a different value underneath. When you place the bottle, the machine reads the resistor and knows which flavor is there, or that the spot is empty. Without the tags everything works the same, and you tell the app what is in each spot.

| Part | Qty | Approx. € |
|---|---|---|
| CD74HC4067 board, 16 channels | 1 per floor | 2 |
| 10 mm copper tape, cut in half | 1 roll | 4.7 |
| 1% resistors, one value per flavor | 1 kit | 4 |
| Thin wire, 28 AWG | 5 m | 2 |
| 10-way flat cable, with plugs and headers | 1 kit | 3 |

The values are 680 Ω, 1 k, 1.5 k, 2.2 k, 3.3 k, 4.7 k, 6.8 k, 10 k, 15 k, 22 k, 33 k and 47 kΩ. That makes 12 different flavors. Two bottles of the same flavor can share a value.

### Light lid (optional)

The [Fireflies](../3d/tampas) lid lights the pebble above the pump that is pouring. It works with one or two floors.

| Part | Qty | € approx. |
|---|---|---|
| WS2812B strip, 5 V, 60 LEDs per meter, 10 mm, without a silicone sleeve. It takes 20 LEDs | 1 m | 12 |
| Pair of 3-way JST SM plugs, with wires | 1 | 1 |
| 0.5 A resettable fuse (PTC) | 1 | 0.5 |
| 1N4007 diode, pack of 10 | 1 | 1 |
| 330 Ω resistor, pack of 10 | 1 | 1.1 |

It also takes a 100 µF capacitor and three JST-XH contacts, from the packs you already buy, and a little more filament. The strip, the plugs and the PTC are estimates. The 1 m strips I found in shops in Portugal were waterproof, and those do not fit the groove.

### M3 screws

One floor takes 29, and four of them close the supply box. Each extra floor takes 18. The pumps take none: they click together.

| Type | One floor | Each extra floor |
|---|---|---|
| Countersunk × 8 | 14 | 10 |
| Countersunk × 10 | 11 | 4 |
| Socket head × 16 | 3 | 3 |
| Grub screw × 5 | 1 | 1 |

### How much tube to buy

Each flavor uses a single piece of tube with no joints, from the bottom of the bottle to the spout. The lengths come from the model, and the cuts already include about 20% to spare.

| Pump | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| First floor, cut in cm | 80 | 80 | 90 | 95 | 95 | 100 | 95 | 90 | 85 | 80 |
| Second floor, cut in cm | 65 | 65 | 75 | 80 | 80 | 85 | 80 | 80 | 70 | 65 |
| Third floor, cut in cm | 80 | 85 | 90 | 95 | 100 | 100 | 100 | 95 | 85 | 85 |

- **One floor with 10 pumps:** 8.9 m. Buy 10 m.
- **The machine in the model, with 14 pumps:** 11.6 m. Buy 12 m.
- **Two full floors:** 16.4 m. Buy 17 m.
- **Three full floors:** 25.5 m. Buy 26 m.

The model draws all of the first floor and pumps 1, 2, 9 and 10 of the second. The other lengths are by comparison.

## Size

| | One floor | Two floors |
|---|---|---|
| Width × depth | 34 × 35 cm | 34 × 35 cm |
| Height, with the stones | about 19 cm | about 34 cm |
| Flavors | 10 | 20 |
| Glass | up to 85 mm in diameter and 130 mm tall | the same |
| Filament, before waste | about 1.9 kg | about 3.0 kg, with 14 pumps |

The supply box stands apart and measures 15 × 9 × 5 cm.

**Limit: three floors.** With three, stand it against a wall and tie the top to it, because it becomes easy to tip over. The model has no hole or bracket for that yet: until it does, stay at two. The cable, the supply and the 32 nozzle holes also stop at three.

## Wiring

![Wiring](wiring.svg)

| Signal | GPIO | Goes to |
|---|---|---|
| Tower STEP | 19 | tower driver |
| Tower DIR | 18 | tower driver |
| Pump STEP, floors 1, 2 and 3 | 26, 17, 16 | each floor driver |
| Pump DIR | 25 | every floor driver |
| Hall sensor, floors 1, 2 and 3 | 32, 35, 23 | each with 10 kΩ to 3V3 |
| Tower infrared sensor | 36 | OUT of the HW-201 module, directly |
| Tags: S0, S1, S2, S3 | 13, 14, 21, 22 | every floor reader |
| Tags: SIG | 34 | every floor reader, with a single 10 kΩ to 3V3 |
| Tags: EN, floors 1, 2 and 3 | 4, 5, 15 | that floor's reader, with 10 kΩ to 3V3 |
| Lid lights, optional | 17 with one floor, 16 with two | LED strip, on the STEP wire of the floor that is not there |
| Home switch | 33 | microswitch and GND |
| Lid loop | 27 | shell switch, floor cables, top switch and EN |

- **EN:** joins every driver, with 4.7 kΩ to 3V3. Each DRV8825 already pulls this pin down a little, so a larger resistor leaves the signal at the limit with three floors. With two or three, 2.2 kΩ gives more margin. Ask someone who knows electronics to check.
- **Supply:** it stays outside, in a printed box, and connects to the machine with a round 12 V plug, + on the center. The model assumes 85 × 58 × 33 mm. Measure yours: the box and its lid change with it.
- **5 V:** it goes through a jumper to the ESP32 VIN. Put the cap on only after you measure 5.0 V, and take it off to use USB with the 12 V on.
- **2.5 A slow (T) fuse:** at the 12 V input of the main board. In a short, it should open before the thin wires heat up. Do not use a stronger one: the supply gives 5 A and may not blow a 4 A fuse.
- **Drivers:** they are all the same, one DRV8825 with a capacitor per motor. The tower one sits on the main board, and each floor has its own on the floor board, next to the motor. All are socketed: they come out without a soldering iron.
- **Driver mode:** RST, SLP and M2 at a high level give 1/16 steps. Use 3V3 for the tower driver and 5 V for the floor ones.
- **Tower sensor:** VCC to 3V3, **never 5 V**, and GND. It needs no resistor: the module has its own.
- **Tag reader:** power it from 3V3, never 5 V, because its reading goes straight to the ESP32.
- **Current:** set the trimpot to 0.50 V, about 1.0 A per motor. More than that heats the motor and can soften the PETG.

![The main board in its tray and a floor board next to the motor](img/eletronica.png)

### The 230 V side

1. **Live, brown:** from the power cord to the L terminal of the supply.
2. **Neutral, blue:** from the cord to the N terminal.
3. **Earth, green and yellow:** from the cord to the earth terminal.

The cord is fixed and enters through a cable gland, which grips its jacket. There is no switch: **to turn it off, unplug it.** All of this sits in a printed box, closed by four screws, beside the machine and 50 cm or more from the bottles. A divider keeps the 230 V apart from the 12 V side, and four pads on the lid hold the supply. Only 12 V goes from the box to the machine. These supplies usually have a fuse inside: ask the electrician to check yours.

![The supply box, open and closed](img/caixa-fonte.png)

### The plugs

Every part of the circuit is a module that comes out of the machine without a soldering iron.

| Plug | Ways | Goes to |
|---|---|---|
| ANDARES (floors) | 16 | flat cable up the tower |
| FRASCOS (bottles) | 10 | tag readers (optional) |
| TORRE (tower) | 4 | tower motor |
| SENSOR | 3 | HW-201 module |
| ZERO (home) | 2 | home switch |
| CASCA (shell) | 2 | shell switch |

**ANDARES**, in order: 12 V on 1 to 3, GND on 4 to 6, 5 V on 7, LOOP on 8, EN on 9, DIR on 10, STEP A, B and C on 11 to 13, HALL A, B and C on 14 to 16. Each floor uses STEP A and HALL A, and passes B up as A and C up as B. That way every floor board is the same.

**FRASCOS**, in order: 3V3, GND, S0, S1, S2, S3, SIG, EN A, EN B, EN C. It runs up inside the bamboo and shifts the same way.

**LIGHTS**, optional: three loose contacts on the waiting socket of the top floor, next to the two from the top switch.

| Socket pin | Goes to | On the way |
|---|---|---|
| 6, GND | − of the strip | |
| 7, 5 V | + of the strip | 0.5 A PTC, then a 1N4007 with the stripe toward the lid |
| 11, spare STEP | DIN of the strip | 330 Ω |

- **Voltage:** the diode leaves the strip at about 4.2 V. That way it understands the 3.3 V signal from the ESP32 with no extra chip.
- **Current:** the program holds the strip at 250 mA. All white at full power, it would ask for about 1 A.
- **Added a floor?** The contacts move to the socket on the top floor. With three floors no wire is left.

### How the tower notices lost steps

The bushing under the tower carries a wheel with six teeth and six gaps, 30° each. The HW-201 module stands in the well, facing it: its light turns on at a tooth and off at a gap. An edge passes 8° before every stop, so the signal flips just before each pump.

1. The tower counts the flips as it turns. If one is missing, it goes back to the home switch and tries again.
2. Near the pump it slows down and looks for the last flip. That tells it where the tower really is.
3. It moves the last 8° and checks the signal. Only then does the pump turn. If it fails twice, the machine stops and says so.

The sensor does **not prevent** lost steps: it finds and corrects them. It only misses the last 8°, which the tower covers slowly. One is enough, because the towers of all floors turn together. If everything fails, an end stop on the table holds the tower before it touches the shell. The pumps already had the hall sensor for this.

### Where the wires and tubes run

![Tubes and wires in place, without the shell](img/tubos.png)

- **Wires:** the 16-way flat cable goes up the hollow center of the tower, so it turns with the tower and does not wind up. On each floor it leaves through the window in the neck to the floor board, next to the motor, and comes back to climb to the next one.
- **In the tray:** the main board sits under the floor, in a tray held by three screws. The spare cable folds into the gap at the front and ties to two ears. The cables twist only inside the hollow neck of the tower, by 270° at most.
- **Tag wires:** they leave each reader through a channel in the pad, run in grooves in the base floor and climb raceways to the reader board, upright in the well. It is the same on every floor.
- **Hoses:** each one is a single piece from bottle to spout. It comes down from the bottle in a rail outside the shell, enters the pump, goes around the rotor and leaves underneath. There are no joints or fittings. The pump cover locks the hose at the way in and the way out, so the rollers cannot drag it. Then it lies in one lane of the floor combs, half on each side, and goes up inside the bamboo to the spout. None passes near the tower.
- **Bends:** the tightest ones have a radius of about 5.5 mm, where the hose enters the pump and at the top of the rail. If yours kinks there, leave a little more slack.

![Tubes and wires on the base floor](img/canaletas.png)

## Watch out

- **Unplug it** before opening it, before touching any plug, and before adding or removing a floor.
- **There is 230 V in the supply box.** Open it only with the cord out of the wall. A power strip with a switch helps day to day, but is not enough for opening it. The earth wire is mandatory, because the supply has a metal case. Ordinary PETG can feed a fire: print the box and its lid in a filament that does not spread flame (V-0). Simpler still is a ready-made 12 V 5 A adapter with a 5.5 × 2.1 mm plug, positive on the center: it does away with the box and all the 230 V work.
- **The lid loop is a help, not a guarantee.** It does not notice a middle shell that was unscrewed and lifted together with everything above it. With the [peek clip](assembly.md#to-look-inside) it stays closed on purpose, and the blade turns uncovered.
- **Do not lift the machine by the bottle pads.** In the simulation, a pad fell below the margin we want when pulled with 53 N. Take the bottles and the cup off, hold it by the lower base with both hands and have someone carry the cup tray along: it only clips on, and the tubes run through it.
- **Food:** only the tube and the bottle touch the flavor. Use food-grade ones, food flavoring only, never essential oil, and wash them at every change.
- **Get a second opinion:** show the circuit to someone who knows electronics, and the 230 V part to an electrician, before you power it.

## What is still assumed

The model assumes a motor with a 40 mm body and a 22 mm shaft, and a bottle up to 62 mm in diameter and 128 mm tall with its cap, or 123 mm with a tag. Measure yours before printing. The 85 × 58 × 33 mm supply is also a common size, not a measurement of yours. The 0.25 ml per turn is also a calculation: [test 3](../codigo) shows the real value. The HW-201 rails assume a 32 × 14 mm board, up to 15 mm wide and 2 mm thick, with the 5 mm lamps side by side at one end. Check yours before printing the base.
